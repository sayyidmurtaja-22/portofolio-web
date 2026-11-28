import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import { usePageTransition } from '../motion/TransitionOverlay';
import PillButton from '../motion/PillButton';

const LINKS = [
  ['about', 'About'],
  ['skills', 'Skills in practice'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['resume', 'CV'],
];

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const { runWipe } = usePageTransition();
  const [open, setOpen] = useState(false);
  const [navTheme, setNavTheme] = useState('light');
  const menuButton = useRef(null);
  const { pathname } = useLocation();
  const homeAnchor = (id) => (pathname === '/' ? '#' : '/#') + id;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    window.dispatchEvent(new CustomEvent('portfolio-scroll-lock', { detail: { paused: open } }));
    return undefined;
  }, [open]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const updateTheme = () => {
      const sections = document.querySelectorAll('[data-theme-section]');
      const probeY = 44;
      let active = 'light';
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          active = section.getAttribute('data-theme-section') || 'light';
        }
      });
      setNavTheme(active);
    };

    updateTheme();
    const onFrame = () => updateTheme();
    window.addEventListener('scroll', onFrame, { passive: true });
    window.addEventListener('resize', onFrame, { passive: true });
    document.addEventListener('scroll', onFrame, { passive: true, capture: true });
    return () => {
      window.removeEventListener('scroll', onFrame);
      window.removeEventListener('resize', onFrame);
      document.removeEventListener('scroll', onFrame, { capture: true });
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 1100px)');
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  const handleLanguageChange = (nextLang) => {
    if (nextLang === language) return;
    runWipe(() => setLanguage(nextLang));
  };

  return (
    <header className="site-header" data-theme-nav={navTheme}>
      <nav className="section-shell nav-inner" aria-label={t('Main navigation')}>
        <Link to={homeAnchor('home')} className="wordmark" onClick={() => setOpen(false)}>
          SAYYID<span>[MR]</span>
        </Link>

        <div className="desktop-links">
          {LINKS.map(([id, label]) => (
            <Link key={id} to={homeAnchor(id)}>
              {t(label)}
            </Link>
          ))}
        </div>

        <div className="nav-controls">
          <label htmlFor="site-language" className="sr-only">
            {t('Website language')}
          </label>
          <span className="lang-select-wrap">
            <select
              id="site-language"
              value={language}
              onChange={(event) => handleLanguageChange(event.target.value)}
            >
              <option value="en">EN</option>
              <option value="id">ID</option>
            </select>
          </span>

          <PillButton
            as="link"
            to={homeAnchor('resume')}
            variant={navTheme === 'light' ? 'dark' : 'light'}
            className="nav-cta-secondary"
          >
            {t('View CV')}
          </PillButton>

          <PillButton
            as="link"
            to={homeAnchor('contact')}
            variant={navTheme === 'cobalt' ? 'light' : 'cobalt'}
            className="nav-cta-primary"
          >
            {t('Contact')}
          </PillButton>

          <button
            type="button"
            ref={menuButton}
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? t('Close') : 'Menu'}
            <span aria-hidden="true">{open ? '−' : '+'}</span>
          </button>
        </div>
      </nav>

      {open && (
        <nav id="mobile-navigation" className="mobile-navigation" aria-label={t('Mobile navigation')}>
          {[...LINKS, ['contact', 'Contact']].map(([id, label]) => (
            <Link key={id} to={homeAnchor(id)} onClick={() => setOpen(false)}>
              <span>{t(label)}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
