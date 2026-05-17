import { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useStudents } from '../context/StudentContext';
import { motion } from 'framer-motion';
import { Search, Bell, SunMoon, Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const { theme, toggleTheme } = useApp();
  const { stats } = useStudents();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navRef = useRef(null);
  const [activeRect, setActiveRect] = useState(null);
  const [navContainerLeft, setNavContainerLeft] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  useEffect(() => {
    const updateIndicator = () => {
      const container = navRef.current;
      if (!container) return setActiveRect(null);
      setNavContainerLeft(container.getBoundingClientRect().left);
      const active = container.querySelector('.nav-link.active');
      if (active) {
        const r = active.getBoundingClientRect();
        setActiveRect({ left: r.left, width: r.width });
      } else {
        setActiveRect(null);
      }
    };
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [location]);

  const links = [
    { to: '/', label: 'Home', exact: true },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/students', label: 'Students' },
    { to: '/reports', label: 'Reports' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="container nav-inner">
        {/* Brand */}
        <NavLink to="/" className="nav-brand">
          <div className="nav-logo" aria-hidden>
            <svg width="22" height="22" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="4" y="8" width="28" height="28" rx="6" fill="white" opacity="0.06" />
              <path d="M10 16c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2v16c0 1.1-.9 2-2 2h-8c-1.1 0-2-.9-2-2V16z" fill="white" opacity="0.12" />
              <path d="M16 18h6v12h-6z" fill="white" />
              <circle cx="34" cy="18" r="6" fill="white" opacity="0.16" />
            </svg>
          </div>
          <div className="nav-brand-text">
            <span className="nav-brand-name">EduTrack Pro</span>
          </div>
        </NavLink>

        {/* Desktop links */}
        <div className="nav-links" ref={navLinksRef => (navRef.current = navLinksRef)}>
          {links.map(({ to, label, exact }) => (
            <NavLink key={to} to={to} end={exact}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {label}
              {label === 'Students' && (
                <span className="nav-pill">{stats.total}</span>
              )}
            </NavLink>
          ))}
          {/* active indicator */}
          {activeRect && (
            <motion.div className="nav-indicator" layout transition={{ type: 'spring', stiffness: 260, damping: 30 }} style={{ left: activeRect.left - navContainerLeft, width: activeRect.width }} />
          )}
        </div>

        {/* Actions */}
        <div className="nav-actions">
          <div className="nav-search-wrapper" role="search">
            <Search size={14} className="nav-search-icon" />
            <input
              className="nav-search"
              type="search"
              placeholder="Search students, classes, departments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search students"
            />
          </div>

          <button className="btn btn-ghost btn-icon" aria-label="Notifications"><Bell size={16} /></button>
          <button className="btn btn-ghost btn-icon theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            <SunMoon size={16} />
          </button>

          <NavLink to="/students/new" className="btn btn-primary nav-cta">
            + Add Student
          </NavLink>

          <button className="btn btn-ghost btn-icon hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu" aria-expanded={menuOpen}>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mobile-menu">
          {links.map(({ to, label, exact }) => (
            <NavLink key={to} to={to} end={exact}
              className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}>
              {label}
            </NavLink>
          ))}
          <NavLink to="/students/new" className="btn btn-primary mobile-cta">
            + Add Student
          </NavLink>
        </div>
      )}
    </nav>
  );
}
