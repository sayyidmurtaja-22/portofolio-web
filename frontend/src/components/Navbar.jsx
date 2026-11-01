import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { Link, useLocation } from 'react-router-dom';

const LINKS = [
  ['about', 'About'], ['resume', 'CV'], ['contact', 'Contact'],
  ['projects', 'Projects'], ['skills', 'Skills in practice'], ['experience', 'Experience'],
];

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const { pathname } = useLocation();
  const homeAnchor = (id) => (pathname === '/' ? '#' : '/#') + id;

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') { setOpen(false); menuButton.current?.focus(); }
    };
    const desktop = window.matchMedia('(min-width: 1100px)');
    const onResize = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);
    return () => { document.removeEventListener('keydown', onKeyDown); desktop.removeEventListener('change', onResize); };
  }, [open]);

  return (
    <header className="site-header">
      <nav className="section-shell nav-inner" aria-label={t('Main navigation')}>
        <Link to={homeAnchor('home')} className="wordmark" onClick={() => setOpen(false)}>sayyid<span>murtaja.</span></Link>
        <div className="desktop-links">{LINKS.map(([id, label]) => <Link key={id} to={homeAnchor(id)}>{t(label)}</Link>)}</div>
        <div className="nav-controls">
          <label htmlFor="site-language" className="sr-only">{t('Website language')}</label>
          <select id="site-language" value={language} onChange={(event) => setLanguage(event.target.value)}><option value="en">EN</option><option value="id">ID</option></select>
          <button type="button" ref={menuButton} className="menu-toggle" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? t('Close') : 'Menu'}<span aria-hidden="true">{open ? '−' : '+'}</span></button>
        </div>
      </nav>
      {open && <nav id="mobile-navigation" className="mobile-navigation" aria-label={t('Mobile navigation')}>{LINKS.map(([id, label]) => <Link key={id} to={homeAnchor(id)} onClick={() => setOpen(false)}>{t(label)}</Link>)}</nav>}
    </header>
  );
}
