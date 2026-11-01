import { useLanguage } from '../LanguageContext';
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Footer() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  return <footer className="site-footer section-shell"><p>© {new Date().getFullYear()} Muhammad Sayyid Murtaja</p><p>{t("Built with React & Vite.")}</p><Link to={pathname === '/' ? '#home' : '/#home'} className="text-link">{t(pathname === '/' ? 'Back to top ↑' : 'Back to home')}</Link></footer>;
}
