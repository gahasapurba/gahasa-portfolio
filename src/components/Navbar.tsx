import { useEffect, useState } from 'react';
import { ArrowRight, FileText, Menu, MessageSquare, Moon, Sun, X } from 'lucide-react';
import { PERSONAL_DATA } from '../data/personalData';
import type { Theme } from '../lib/theme';

interface NavbarProps {
  theme: Theme;
  toggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ theme, toggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const nextTheme = theme === 'dark' ? 'Light' : 'Dark';

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 860) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <nav className="nav" aria-label="Main">
      <div className="container nav-inner">
        <a href="#top" className="brand" onClick={close}>
          <img className="avatar-ring" src={PERSONAL_DATA.avatar} alt="" width={34} height={34} />
          <span>{PERSONAL_DATA.shortName}</span>
        </a>

        <ul className="nav-links">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-icon"
            onClick={toggleTheme}
            title={`Switch to ${nextTheme} Mode`}
            aria-label={`Switch to ${nextTheme} Mode`}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="btn nav-resume" href={PERSONAL_DATA.resumeUrl} target="_blank" rel="noreferrer">
            Resume
          </a>
          <button
            type="button"
            className="btn btn-icon nav-menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-drawer" className="drawer mobile-drawer">
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a className="drawer-link" href={l.href} onClick={close}>
                  <span>{l.label}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <div className="drawer-actions">
            <a className="btn" href={PERSONAL_DATA.resumeUrl} target="_blank" rel="noreferrer">
              <FileText size={15} aria-hidden="true" /> Resume
            </a>
            <a className="btn btn-gold" href={PERSONAL_DATA.whatsappLink} target="_blank" rel="noreferrer">
              <MessageSquare size={15} aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
