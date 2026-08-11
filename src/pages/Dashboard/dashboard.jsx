import "./dashboard.css";
import Header from "../../components/Header/header";
import ScannerCard from "../../components/Scannercard/scannerCard";
import StatCard from "../../components/Statcard/statCard";

const pendencias = [
  { dot: "coral", turma: "7º Ano B — Matemática", detalhe: "Lista de frações · enviado há 2h", count: 23 },
  { dot: "amber", turma: "9º Ano A — Ciências", detalhe: "Relatório do experimento · enviado há 5h", count: 18 },
  { dot: "sky", turma: "6º Ano C — Português", detalhe: "Interpretação de texto · enviado ontem", count: 31 },
  { dot: "coral", turma: "8º Ano A — Matemática", detalhe: "Equações do 1º grau · enviado ontem", count: 12 },
];

const ranking = [
  { turma: "7º Ano B", media: 8.9, largura: "92%" },
  { turma: "9º Ano A", media: 8.3, largura: "85%" },
  { turma: "6º Ano C", media: 7.6, largura: "78%" },
  { turma: "8º Ano A", media: 6.9, largura: "70%" },
];

export default function Dashboard() {
  const handleTakePhoto = () => {
    // TODO: integrar captura de foto
  };
  const handleUploadImage = () => {
    // TODO: integrar upload de imagem
  };
  const handleUploadPdf = () => {
    // TODO: integrar upload de PDF
  };

  return (
    <div className="esy-dashboard-page">
      <Header />

      <div className="esy-dashboard-container">
        <ScannerCard
          onTakePhoto={handleTakePhoto}
          onUploadImage={handleUploadImage}
          onUploadPdf={handleUploadPdf}
        />

        <section className="esy-stats">
          <StatCard
            icon="users"
            tone="blue"
            value="11"
            label={"Turmas ativas\nem 6 escolas"}
            linkText="Ver todas as turmas"
          />
          <StatCard
            icon="pending"
            tone="amber"
            value="84"
            label={"Atividades pendentes\npara corrigir"}
            priority
            linkText="Ver pendências"
          />
          <StatCard
            icon="check"
            tone="green"
            value="312"
            label={"Atividades corrigidas\nesta semana"}
            delta={{ direction: "up", text: "18% vs. sem. passada" }}
          />
          <StatCard
            icon="chart"
            tone="purple"
            value="7,2"
            label={"Média geral\ntodas as turmas"}
            delta={{ direction: "up", text: "0,3 vs. mês passado" }}
          />
        </section>

        <section className="esy-lower">
          <div className="esy-panel">
            <div className="esy-panel-head">
              <h2>Pendências recentes</h2>
              <a href="#pendencias">Ver todas</a>
            </div>
            {pendencias.map((p, i) => (
              <div className="esy-pend-row" key={i}>
                <div className={`esy-pend-dot esy-dot-${p.dot}`}></div>
                <div className="esy-pend-info">
                  <div className="esy-pend-title">{p.turma}</div>
                  <div className="esy-pend-sub">{p.detalhe}</div>
                </div>
                <div className="esy-pend-count">{p.count}</div>
              </div>
            ))}
          </div>

          <div className="esy-panel">
            <div className="esy-panel-head">
              <h2>Melhores médias</h2>
              <a href="#ranking">Ver ranking</a>
            </div>
            {ranking.map((r, i) => (
              <div className="esy-rank-row" key={i}>
                <div className="esy-rank-num">{String(i + 1).padStart(2, "0")}</div>
                <div className="esy-rank-name">{r.turma}</div>
                <div className="esy-rank-bar-bg">
                  <div className="esy-rank-bar" style={{ width: r.largura }}></div>
                </div>
                <div className="esy-rank-val">{r.media.toFixed(1).replace(".", ",")}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}