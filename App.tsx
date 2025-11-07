import { useState } from "react";
import jsPDF from "jspdf";

export default function App() {
  const [valorTotalNotas, setValorTotalNotas] = useState<number | "">("");
  const [valorTotalFrete, setValorTotalFrete] = useState<number | "">("");
  const [percentualFrete, setPercentualFrete] = useState<number | null>(null);
  const [numNotas, setNumNotas] = useState<number | "">("");
  const [valoresNotas, setValoresNotas] = useState<number[]>([]);
  const [notasCalculadas, setNotasCalculadas] = useState<[number, number][]>([]);

  const calcularPercentual = () => {
    if (!valorTotalNotas || valorTotalNotas <= 0) {
      alert("O valor total das notas não pode ser zero ou vazio.");
      return;
    }
    if (!valorTotalFrete || valorTotalFrete < 0) {
      alert("Informe um valor válido para o frete.");
      return;
    }
    const percentual = (Number(valorTotalFrete) / Number(valorTotalNotas)) * 100;
    setPercentualFrete(percentual);
    setNotasCalculadas([]);
  };

  const handleNotas = (index: number, valor: string) => {
    const novasNotas = [...valoresNotas];
    novasNotas[index] = parseFloat(valor) || 0;
    setValoresNotas(novasNotas);
  };

  const calcularFretes = () => {
    if (percentualFrete === null) {
      alert("Calcule o percentual de frete primeiro.");
      return;
    }
    const calculadas = valoresNotas.map((nota) => [
      nota,
      (nota * percentualFrete) / 100,
    ]) as [number, number][];
    setNotasCalculadas(calculadas);
  };

  const exportarPDF = () => {
    if (!notasCalculadas.length) {
      alert("Não há dados para exportar.");
      return;
    }

    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Resumo dos Cálculos de Frete", 10, 20);

    let posY = 35;
    notasCalculadas.forEach((nota, i) => {
      doc.text(
        `Nota ${i + 1}: R$${nota[0].toFixed(2)} | Frete: R$${nota[1].toFixed(2)}`,
        10,
        posY
      );
      posY += 10;
    });

    doc.text(
      `Percentual total de frete: ${percentualFrete?.toFixed(4)}%`,
      10,
      posY + 10
    );

    doc.save("resumo-frete.pdf");
  };

  const resetar = () => {
    setValorTotalNotas("");
    setValorTotalFrete("");
    setPercentualFrete(null);
    setNumNotas("");
    setValoresNotas([]);
    setNotasCalculadas([]);
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        maxWidth: 500,
        margin: "0 auto",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h1 style={{ color: "#1e40af" }}>Calculadora de Frete</h1>
      <p>Calcule o percentual e o valor do frete por nota fiscal.</p>

      <div style={{ marginTop: "20px" }}>
        <input
          type="number"
          placeholder="Valor total das notas (R$)"
          value={valorTotalNotas}
          onChange={(e) => setValorTotalNotas(parseFloat(e.target.value))}
          style={{ margin: 5, padding: 8, width: "80%" }}
        />
        <input
          type="number"
          placeholder="Valor total do frete (R$)"
          value={valorTotalFrete}
          onChange={(e) => setValorTotalFrete(parseFloat(e.target.value))}
          style={{ margin: 5, padding: 8, width: "80%" }}
        />
        <button
          onClick={calcularPercentual}
          style={{
            backgroundColor: "#1e40af",
            color: "#fff",
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            marginTop: 10,
          }}
        >
          Calcular Percentual
        </button>
      </div>

      {percentualFrete !== null && (
        <div style={{ marginTop: "20px" }}>
          <h3>Percentual do frete: {percentualFrete.toFixed(4)}%</h3>

          <input
            type="number"
            placeholder="Quantidade de notas"
            value={numNotas}
            onChange={(e) => setNumNotas(parseInt(e.target.value))}
            style={{ margin: 5, padding: 8, width: "60%" }}
          />

          {numNotas > 0 &&
            Array.from({ length: Number(numNotas) }).map((_, i) => (
              <div key={i} style={{ marginTop: "10px" }}>
                <input
                  type="number"
                  placeholder={`Valor da nota ${i + 1} (R$)`}
                  onChange={(e) => handleNotas(i, e.target.value)}
                  style={{ padding: 8, width: "70%" }}
                />
              </div>
            ))}

          {numNotas > 0 && (
            <button
              onClick={calcularFretes}
              style={{
                backgroundColor: "#1e40af",
                color: "#fff",
                padding: "10px 20px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                marginTop: 15,
              }}
            >
              Calcular Frete por Nota
            </button>
          )}
        </div>
      )}

      {notasCalculadas.length > 0 && (
        <div style={{ marginTop: "30px", textAlign: "left" }}>
          <h3>Resumo dos cálculos:</h3>
          {notasCalculadas.map((nota, i) => (
            <p key={i}>
              Nota {i + 1}: R${nota[0].toFixed(2)} | Frete:{" "}
              <span style={{ color: "#dc2626" }}>R${nota[1].toFixed(2)}</span>
            </p>
          ))}
          <p>
            <strong>Percentual total:</strong>{" "}
            {percentualFrete?.toFixed(4)}%
          </p>

          <div style={{ marginTop: "15px" }}>
            <button
              onClick={exportarPDF}
              style={{
                backgroundColor: "#0d9488",
                color: "#fff",
                padding: "10px 20px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                marginRight: 10,
              }}
            >
              Exportar Resumo
            </button>

            <button
              onClick={resetar}
              style={{
                backgroundColor: "#64748b",
                color: "#fff",
                padding: "10px 20px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Novo Cálculo
            </button>
          </div>
        </div>
      )}

      <footer
        style={{
          textAlign: "center",
          marginTop: "50px",
          color: "#555",
          fontSize: "0.9rem",
        }}
      >
        Powered by <strong style={{ color: "#1e40af" }}>tassioandr</strong>
      </footer>
    </div>
  );
}
