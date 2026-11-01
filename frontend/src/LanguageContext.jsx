import React, { createContext, useContext, useEffect, useState } from 'react';
import { INDONESIAN } from './data/translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem('portfolio-language') === 'id' ? 'id' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = language === 'id'
      ? 'Muhammad Sayyid Murtaja | Pengembang Web & Manual QA'
      : 'Muhammad Sayyid Murtaja | Fullstack Developer & Manual QA';
    try {
      localStorage.setItem('portfolio-language', language);
    } catch {
      // The switch still works when browser storage is unavailable.
    }
  }, [language]);

  const t = (text) => language === 'id' ? (INDONESIAN[text] ?? text) : text;

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
