
import React, { useState, useMemo } from 'react';
import type { Invoice } from './types';
import Header from './components/Header';
import CurrencyInput from './components/CurrencyInput';

declare global {
  interface Window {
    jspdf: any;
  }
}

const parseFormattedCurrency = (formattedValue: string): number => {
  if (!formattedValue) return 0;
  const numberString = formattedValue.replace(/\./g, '').replace(',', '.');
  return parseFloat(numberString);
};

const handleCurrencyInputChange = (setter: React.Dispatch<React.SetStateAction<string>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
  const rawValue = e.target.value;
  const digits = rawValue.replace(/\D/g, '');
  
  if (digits === '') {
    setter('');
    return;
  }

  const numberValue = Number(digits) / 100;
  const formatted = new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
  }).format(numberValue);

  setter(formatted);
};

const App: React.FC = () => {
  const [totalInvoices, setTotalInvoices] = useState('');
  const [totalShipping, setTotalShipping] = useState('');
  const [shippingPercentage, setShippingPercentage] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [numInvoices, setNumInvoices] = useState('1');
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  const isPercentageCalculated = shippingPercentage !== null;

  const calculatePercentage = () => {
    setError(null);
    const totalInvoicesValue = parseFormattedCurrency(totalInvoices);
    const totalShippingValue = parseFormattedCurrency(totalShipping);

    if (totalInvoicesValue === 0) {
      setError('O valor total das notas não pode ser zero. Não é possível calcular o percentual do frete.');
      return;
    }
    
    if (totalShippingValue < 0 || totalInvoicesValue < 0) {
        setError('Os valores não podem ser negativos.');
        return;
    }

    const percentage = (totalShippingValue / totalInvoicesValue) * 100;
    setShippingPercentage(percentage);

    const count = parseInt(numInvoices, 10) || 1;
    setInvoices(
      Array.from({ length: count }, (_, i) => ({
        id: i, value: '', shippingValue: 0,
      }))
    );
  };
  
  const handleNumInvoicesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    const count = parseInt(value, 10);

    if (isNaN(count) || count < 1) {
        setNumInvoices('');
        setInvoices([]);
        return;
    }
    
    if (count > 100) return; // Limit to 100 invoices
    setNumInvoices(value);
    
    const newInvoices: Invoice[] = Array.from({ length: count }, (_, i) => {
      return invoices[i] || { id: i, value: '', shippingValue: 0 };
    });
    setInvoices(newInvoices);
  };
  
  const handleInvoiceValueChange = (index: number, formattedValue: string) => {
    if (shippingPercentage === null) return;

    const newInvoices = [...invoices];
    const invoiceValue = parseFormattedCurrency(formattedValue);
    const shipping = (invoiceValue * shippingPercentage) / 100;

    newInvoices[index] = { ...newInvoices[index], value: formattedValue, shippingValue: shipping };
    setInvoices(newInvoices);
  };

  const resetCalculator = () => {
    setTotalInvoices('');
    setTotalShipping('');
    setShippingPercentage(null);
    setError(null);
    setNumInvoices('1');
    setInvoices([]);
  };

  const exportToPDF = () => {
    if (!window.jspdf || !window.jspdf.jsPDF) {
        alert("Erro: Biblioteca PDF não carregada.");
        return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Resumo do Cálculo de Frete", 14, 22);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Percentual do Frete Aplicado: ${shippingPercentage?.toFixed(2).replace('.', ',')}%`, 14, 30);

    const tableColumn = ["Nota Fiscal", "Valor da Nota (R$)", "Valor do Frete (R$)"];
    const tableRows: (string | number)[][] = invoices
      .filter(inv => inv.value)
      .map(invoice => [
        `Nota ${invoice.id + 1}`,
        invoice.value,
        invoice.shippingValue.toFixed(2).replace('.', ','),
      ]);

    const totalInvoiceValue = invoices.reduce((sum, inv) => sum + parseFormattedCurrency(inv.value), 0);
    const totalShippingValue = invoices.reduce((sum, inv) => sum + inv.shippingValue, 0);

    const totalRow = [
      'TOTAL',
      new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 }).format(totalInvoiceValue),
      totalShippingValue.toFixed(2).replace('.', ',')
    ];

    doc.autoTable({
        startY: 40,
        head: [tableColumn],
        body: tableRows,
        foot: [totalRow],
        theme: 'striped',
        headStyles: { fillColor: [30, 58, 138] }, // Dark blue
        footStyles: { fillColor: [203, 213, 225], textColor: [15, 23, 42], fontStyle: 'bold' },
    });
    
    doc.save("resumo_frete.pdf");
  };
  
  const { totalCalculatedInvoices, totalCalculatedShipping } = useMemo(() => {
    return invoices.reduce((acc, inv) => {
        acc.totalCalculatedInvoices += parseFormattedCurrency(inv.value);
        acc.totalCalculatedShipping += inv.shippingValue;
        return acc;
    }, { totalCalculatedInvoices: 0, totalCalculatedShipping: 0 });
  }, [invoices]);


  return (
    <div className="min-h-screen font-sans flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl mx-auto">
        <Header />
        <main className="bg-white rounded-xl shadow-lg p-6 md:p-8 transition-all duration-500">
          
          {/* --- Step 1: Percentage Calculation --- */}
          <div className={`transition-opacity duration-300 ${isPercentageCalculated ? 'opacity-50' : 'opacity-100'}`}>
            <h2 className="text-xl font-semibold text-slate-700 border-b pb-2 mb-4">1. Totais para Cálculo</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <CurrencyInput
                label="Valor total das notas"
                id="totalInvoices"
                value={totalInvoices}
                onChange={handleCurrencyInputChange(setTotalInvoices)}
                disabled={isPercentageCalculated}
              />
              <CurrencyInput
                label="Valor total do frete"
                id="totalShipping"
                value={totalShipping}
                onChange={handleCurrencyInputChange(setTotalShipping)}
                disabled={isPercentageCalculated}
              />
            </div>
            {!isPercentageCalculated && (
              <button
                onClick={calculatePercentage}
                className="w-full bg-blue-800 text-white font-bold py-2.5 px-4 rounded-lg hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-700 transition-colors"
              >
                Calcular Percentual
              </button>
            )}
             {error && <p className="text-red-600 mt-4 text-sm text-center">{error}</p>}
          </div>

          {/* --- Step 2: Invoice Details --- */}
          <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isPercentageCalculated ? 'max-h-[2000px] opacity-100 mt-8' : 'max-h-0 opacity-0 mt-0'}`}>
            <div className="bg-blue-50 border-l-4 border-blue-500 text-blue-800 p-4 rounded-r-lg mb-6">
                <p className="font-bold">O percentual do frete é {shippingPercentage?.toFixed(2).replace('.', ',')}%.</p>
            </div>
            
            <h2 className="text-xl font-semibold text-slate-700 border-b pb-2 mb-4">2. Detalhes das Notas</h2>
            
            <div className="mb-6 max-w-xs">
              <label htmlFor="numInvoices" className="block text-sm font-medium text-slate-700 mb-1">Quantidade de notas</label>
              <input
                type="number"
                id="numInvoices"
                value={numInvoices}
                onChange={handleNumInvoicesChange}
                className="block w-full rounded-lg border-slate-300 py-2 px-3 shadow-sm focus:border-blue-800 focus:ring-blue-800 sm:text-sm"
                min="1"
                max="100"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 mb-8">
              {invoices.map((invoice, index) => (
                <div key={invoice.id} className="relative">
                  <CurrencyInput
                    label={`Valor da Nota ${index + 1}`}
                    id={`invoice-${index}`}
                    value={invoice.value}
                    onChange={(e) => handleInvoiceValueChange(index, e.target.value)}
                  />
                  <div className="text-right text-sm text-slate-500 mt-1 pr-1">
                    Frete: <span className="font-medium text-slate-600">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(invoice.shippingValue)}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* --- Summary --- */}
            <h2 className="text-xl font-semibold text-slate-700 border-b pb-2 mb-4">3. Resumo</h2>
            <div className="bg-slate-50 rounded-lg p-4">
                <div className="flow-root">
                    <ul role="list" className="divide-y divide-slate-200">
                        {invoices.filter(inv => inv.value).map((invoice) => (
                            <li key={invoice.id} className="py-3 sm:py-4">
                                <div className="flex items-center space-x-4">
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-slate-900 truncate">Nota {invoice.id + 1}</p>
                                        <p className="text-sm text-slate-500 truncate">Valor: {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(parseFormattedCurrency(invoice.value))}</p>
                                    </div>
                                    <div className="inline-flex items-center text-base font-semibold text-slate-900">
                                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(invoice.shippingValue)}
                                    </div>
                                </div>
                            </li>
                        ))}
                         {invoices.filter(inv => inv.value).length === 0 && (
                            <p className="text-sm text-slate-500 text-center py-4">Nenhuma nota inserida ainda.</p>
                         )}
                    </ul>
                </div>
                <div className="border-t-2 border-dashed border-slate-300 mt-4 pt-4 flex justify-between items-center font-bold text-slate-800">
                    <span className="text-lg">TOTAL</span>
                    <div className="text-right">
                        <p>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalCalculatedShipping)}</p>
                        <p className="text-sm font-normal text-slate-500">sobre {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalCalculatedInvoices)}</p>
                    </div>
                </div>
            </div>

            {/* --- Actions --- */}
            <div className="mt-8 flex flex-col md:flex-row gap-4">
              <button
                onClick={resetCalculator}
                className="w-full md:w-auto flex-1 order-2 md:order-1 bg-slate-200 text-slate-800 font-bold py-2.5 px-4 rounded-lg hover:bg-slate-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-colors"
              >
                Novo Cálculo
              </button>
              <button
                onClick={exportToPDF}
                disabled={invoices.filter(inv => inv.value).length === 0}
                className="w-full md:w-auto flex-1 order-1 md:order-2 bg-blue-800 text-white font-bold py-2.5 px-4 rounded-lg hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-700 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed"
              >
                Exportar Resumo (PDF)
              </button>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
};

export default App;
