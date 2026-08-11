import "./header.css";
import logo from "../../assets/logo.png";

export default function Header() {
  return (
    <nav className="esy-header">
      <div className="esy-header-inner">
        <div className="esy-brand">
          <img src={logo} alt="EduSync" className="esy-brand-mark" />
          <div className="esy-brand-text">
          </div>
        </div>

        <div className="esy-header-right">
          <button className="esy-bell" aria-label="Notificações" />
          <div className="esy-user-chip">
            <div className="esy-avatar">AS</div>
            <span>Ana Silva</span>
          </div>
        </div>
      </div>
    </nav>
  );
}