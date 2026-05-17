import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <Link to="/" className="footer-brand">
            <div className="footer-logo">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7l10 5 10-5-10-5z" fill="currentColor"/>
                <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <span>EduTrack Pro</span>
          </Link>
          <span className="footer-copy">© {year} · Built with React 18 + Vite</span>
        </div>
        <div className="footer-links">
          {[['/', 'Home'], ['/dashboard', 'Dashboard'], ['/students', 'Students'], ['/reports', 'Reports']].map(([to, label]) => (
            <Link key={to} to={to} className="footer-link">{label}</Link>
          ))}
        </div>
        <div className="footer-stack">
          {['React 18', 'React Router v6', 'Vite', 'localStorage'].map(t => (
            <span key={t} className="badge badge-blue" style={{ fontSize: 10 }}>{t}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
