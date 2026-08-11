import "./statCard.css";

// Ícones definidos diretamente aqui dentro — sem lookup por string,
// pra nunca mais correr o risco de mostrar o nome da chave como texto.
function IconUsers() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  );
}
function IconPending() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
    </svg>
  );
}
function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}
function IconChart() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}

const ICON_COMPONENTS = {
  users: IconUsers,
  pending: IconPending,
  check: IconCheck,
  chart: IconChart,
};

/**
 * props:
 *  icon: "users" | "pending" | "check" | "chart"
 *  tone: "blue" | "amber" | "green" | "purple"
 *  value: string | number
 *  label: string (pode ter \n para quebrar linha)
 *  priority: boolean -> mostra selo "PRIORIDADE"
 *  linkText / onLinkClick: rodapé com link
 *  delta: { direction: "up" | "down", text: string } -> rodapé com variação
 */
export default function StatCard({
  icon = "users",
  tone = "blue",
  value,
  label,
  priority = false,
  linkText,
  onLinkClick,
  delta,
}) {
  const IconComponent = ICON_COMPONENTS[icon] || IconUsers;

  return (
    <div className="esy-stat-card">
      <div className="esy-stat-top">
        <div className={`esy-stat-icon esy-icon-${tone}`}>
          <IconComponent />
        </div>
        {priority && <span className="esy-tag-priority">Prioridade</span>}
      </div>
      <div className="esy-stat-num">{value}</div>
      <div className="esy-stat-label">
        {label.split("\n").map((line, i) => (
          <span key={i}>
            {line}
            <br />
          </span>
        ))}
      </div>
      <div className="esy-stat-foot">
        {linkText && (
          <button className="esy-stat-link" onClick={onLinkClick}>
            {linkText}
          </button>
        )}
        {delta && (
          <span className={`esy-stat-delta ${delta.direction === "up" ? "esy-up" : "esy-down"}`}>
            {delta.direction === "up" ? "↑" : "↓"} {delta.text}
          </span>
        )}
      </div>
    </div>
  );
}