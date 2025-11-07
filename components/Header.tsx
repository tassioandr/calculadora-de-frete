
import React from 'react';
import CalculatorIcon from './CalculatorIcon';
import InvoiceIcon from './InvoiceIcon';

const Header: React.FC = () => {
  return (
    <div className="text-center mb-8">
      <div className="flex justify-center items-center gap-3 mb-4">
        <CalculatorIcon className="w-8 h-8 text-blue-800" />
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800">Calculadora de Frete</h1>
        <InvoiceIcon className="w-8 h-8 text-blue-800" />
      </div>
      <p className="text-md md:text-lg text-slate-500">
        Calcule rapidamente o percentual e o valor do frete por nota.
      </p>
    </div>
  );
};

export default Header;
