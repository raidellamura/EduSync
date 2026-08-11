import "./scannerCard.css";

const ICONS = {
  camera: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  ),
  upload: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  ),
  file: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  ),
};

export default function ScannerCard({ onTakePhoto, onUploadImage, onUploadPdf }) {
  return (
    <section className="esy-scanner-card">
      <div className="esy-scanner-grid">
        <div className="esy-scanner-copy">
          <center>
          <h1>Scanner de Atividades</h1></center>
          <div className="esy-scanner-btns">
            <button className="esy-btn esy-btn-primary" onClick={onTakePhoto}>
              {ICONS.camera} Tirar Foto
            </button>
            <button className="esy-btn esy-btn-ghost" onClick={onUploadImage}>
              {ICONS.upload} Enviar Imagem
            </button>
            <button className="esy-btn esy-btn-ghost" onClick={onUploadPdf}>
              {ICONS.file} Enviar PDF
            </button>
          </div>
        </div>

        <div className="esy-scan-box" aria-hidden="true">
          <div className="esy-scan-doc">
            <i></i>
            <i></i>
            <i></i>
            <i></i>
          </div>
          <div className="esy-scan-line"></div>
          <div className="esy-scan-frame">
            <div className="esy-corner esy-tl"></div>
            <div className="esy-corner esy-tr"></div>
            <div className="esy-corner esy-bl"></div>
            <div className="esy-corner esy-br"></div>
          </div>
        </div>
      </div>
    </section>
  );
}