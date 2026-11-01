import { useLanguage } from '../LanguageContext';
import React from 'react';

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section id="home" className="hero section-shell">
      <div className="hero-copy">
        <p className="hero-intro">{t("Hi, I’m Sayyid Murtaja.")}</p>
        <h1>{t("I build web apps.")}<br /><span>{t("And test them.")}</span></h1>
        <p className="hero-description">{t("I build web, AI, and mobile applications, with internship experience in fullstack development and manual QA. I’m looking for Software Engineering, Fullstack Development, or QA Tester opportunities.")}</p>
        <div className="action-row">
          <a href="#projects" className="button button-primary">{t("View my projects")}</a>
          <a href="#about" className="text-link">{t("A little about me")}</a>
        </div>
        <p className="hero-location">{t("Tangerang, Indonesia")} <span aria-hidden="true">·</span> {t("Open to work")}</p>
      </div>
      <figure className="hero-portrait">
        <div className="portrait-frame"><img src="/wisuda.JPG" alt={t('Muhammad Sayyid Murtaja at his graduation from Universitas Jenderal Soedirman')} width="1368" height="1824" fetchPriority="high" /></div>
        <figcaption><span>{t("Muhammad Sayyid Murtaja")}</span><span>{t("Fullstack Development & QA")}</span></figcaption>
      </figure>
      <div className="hero-footnote"><span>{t("Web development · Software testing · Geospatial data")}</span><a href="#projects">{t("Work & projects")} <span aria-hidden="true">↓</span></a></div>
    </section>
  );
}
