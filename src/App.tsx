import React, { useState, useRef } from 'react'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import Logo from './assets/logo.svg'

export default function App() {
  const [valorTotalNotas, setValorTotalNotas] = useState<number | ''>('')
  const [valorTotalFrete, setValorTotalFrete] = useState<number | ''>('')
  const [percentualFrete, setPercentualFrete] = useState<number | null>(null)
  const [numNotas, setNumNotas] = useState<number | ''>('')
  const [valoresNotas, setValoresNotas] = useState<number[]>([])
  const [notasCalculadas, setNotasCalculadas] = useState<[number, number][]>([])
  const containerRef = useRef<HTMLDivElement | null>(null)

  const calcularPercentual = () => {
    if (!valorTotalNotas || valorTotalNotas <= 0) {
      alert('O valor total das notas não pode ser zero ou vazio.')
      return
    }
    if (valorTotalFrete === '' || valorTotalFrete < 0) {
      alert('Informe um valor válido para o frete.')
      return
    }
    const percentual = (Number(valorTotalFrete) / Number(valorTotalNotas)) * 100
    setPercentualFrete(percentual)
    setNotasCalculadas([])
    setValoresNotas([])
  }

  const handleNotas = (index: number, valor: string) => {
    const novas = [...valoresNotas]
    novas[index] = parseFloat(valor) || 0
    setValoresNotas(novas)
  }

  const calcularFretes = () => {
    if (percentualFrete === null) {
      alert('Calcule o percentual de frete primeiro.')
      return
    }
    const calculadas = valoresNotas.map((nota) => [
      nota,
      (nota * percentualFrete) / 100,
    ]) as [number, number][]
    setNotasCalculadas(calculadas)
  }

  const exportarPDF = async () => {
    if (!notasCalculadas.length) {
      alert('Não há dados para exportar.')
      return
    }
    const element = containerRef.current || document.body
    const canvas = await html2canvas(element, { scale: 2 })
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'px',
      format: 'a4'
    })
    const imgProps = (pdf as any).getImageProperties(imgData)
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.save('resumo-frete.pdf')
  }

  const resetar = () => {
    setValorTotalNotas('')
    setValorTotalFrete('')
    setPercentualFrete(null)
    setNumNotas('')
    setValoresNotas([])
    setNotasCalculadas([])
  }

  return (
    <div className="container" ref={containerRef}>
      <div className="header">
        <img src={Logo} alt="logo" className="logo" />
        <div>
          <h1 style={{ margin: 0, color: '#1e40af' }}>Calculadora de Frete</h1>
          <p style={{ margin: 0 }}>Calcule percentual e frete por nota de forma prática.</p>
        </div>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <label>Valor total das notas (R$)</label>
        <input className="input" type="number" value={valorTotalNotas as any} onChange={(e)=>setValorTotalNotas(e.target.value === '' ? '' : parseFloat(e.target.value))} />
        <label>Valor total do frete (R$)</label>
        <input className="input" type="number" value={valorTotalFrete as any} onChange={(e)=>setValorTotalFrete(e.target.value === '' ? '' : parseFloat(e.target.value))} />
        <button className="button btn-primary" onClick={calcularPercentual} style={{marginTop:10}}>Calcular Percentual</button>

        {percentualFrete !== null && (
          <div style={{marginTop:12}}>
            <h3>Percentual do frete: {percentualFrete.toFixed(4)}%</h3>
            <label>Quantidade de notas</label>
            <input className="input" type="number" value={numNotas as any} onChange={(e)=>setNumNotas(e.target.value === '' ? '' : parseInt(e.target.value))} />
            {numNotas > 0 && Array.from({length: Number(numNotas)}).map((_, i)=>(
              <div key={i} style={{marginTop:8}}>
                <input className="input" type="number" placeholder={`Valor da nota ${i+1} (R$)`} onChange={(e)=>handleNotas(i, e.target.value)} />
              </div>
            ))}
            {numNotas > 0 && <button className="button btn-success" onClick={calcularFretes} style={{marginTop:10}}>Calcular Frete por Nota</button>}
          </div>
        )}

        {notasCalculadas.length > 0 && (
          <div style={{marginTop:16, textAlign:'left'}}>
            <h3>Resumo dos cálculos:</h3>
            {notasCalculadas.map((nota, i)=>(
              <p key={i}>Nota {i+1}: R${nota[0].toFixed(2)} | Frete: <span style={{color:'#dc2626'}}>R${nota[1].toFixed(2)}</span></p>
            ))}
            <p><strong>Percentual total:</strong> {percentualFrete?.toFixed(4)}%</p>
            <p><strong>Total frete:</strong> R${notasCalculadas.reduce((s, n)=>s + n[1], 0).toFixed(2)}</p>

            <div style={{display:'flex', gap:8, marginTop:8}}>
              <button className="button" onClick={exportarPDF}>Exportar Resumo</button>
              <button className="button" onClick={resetar}>Novo Cálculo</button>
            </div>
          </div>
        )}
      </div>

      <footer className="footer">
        powered by <strong style={{color:'#1e40af'}}>tassioandr</strong>
      </footer>
    </div>
  )
}
