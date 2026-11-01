import { useLanguage } from '../LanguageContext';
import React from 'react';

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="about-section section-shell section-space">
      <div><p className="section-label">{t("About me")}</p><h2>{t("From marine science")}<br />{t("to building")}<br /><em>{t("web apps.")}</em></h2></div>
      <div className="about-copy">
        <p className="lead">{t("I’m Muhammad Sayyid Murtaja, a Marine Science graduate from Universitas Jenderal Soedirman. I now focus on web development and software testing.")}</p>
        <p>{t("My interest in data and maps carries into my projects: a weather station dashboard, a marine research catalog, and WebGIS. I have also built websites for a company and a tourism village.")}</p>
        <p>{t("I contributed to Platform E-Learning with a team, working on web UI, frontend/backend integration and bug fixes. My experience also includes manual software testing.")}</p>
        <p>{t("For testing, I write SIT/UAT scenarios, prepare test data, and record the results with screenshots. This helps me understand an app both as a developer and as a user.")}</p>
        <p>{t("Indonesian (native) · English (intermediate)")}</p>
        <a href="#experience" className="text-link">{t("Read about my work experience")}</a>
      </div>
    </section>
  );
}
