import { useLanguage } from '../LanguageContext';
import React from 'react';

export default function Footer() {
  const { t } = useLanguage();
  return <footer className="site-footer section-shell"><p>© {new Date().getFullYear()} Muhammad Sayyid Murtaja</p><p>{t("Built with React & Vite.")}</p><a href="#home" className="text-link">{t("Back to top ↑")}</a></footer>;
}
