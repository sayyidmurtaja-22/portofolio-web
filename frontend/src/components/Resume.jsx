import { useLanguage } from '../LanguageContext';
import React, { useState } from 'react';

const CVS = {
  ID: { label: 'Bahasa Indonesia', file: '/CV_Final_Muhammad_Sayyid_Murtaja_ID.pdf' },
  EN: { label: 'English', file: '/CV_Final_Muhammad_Sayyid_Murtaja_EN.pdf' },
};

export default function Resume() {
  const { t } = useLanguage();
  const [language, setLanguage] = useState('EN');
  const [page, setPage] = useState(1);
  const cv = CVS[language];
  return (
    <section id="resume" className="resume-section">
      <div className="section-shell resume-layout">
        <div className="resume-copy">
          <p className="section-label">{t("Curriculum vitae")}</p>
          <h2>{t("My experience,")}<br /><em>{t("in one document.")}</em></h2>
          <p>{t("My education, work experience, and projects. Read the preview here or download the full CV in English or Bahasa Indonesia.")}</p>
          <label htmlFor="cv-language">{t("CV language")}</label>
          <select id="cv-language" value={language} onChange={(event) => { setLanguage(event.target.value); setPage(1); }}>
            <option value="EN">{t("English")}</option><option value="ID">{t("Bahasa Indonesia")}</option>
          </select>
          <div className="action-row">
            <a href={cv.file} download className="button button-primary">{t('Download')} {t(cv.label)} CV</a>
            <a href={cv.file} target="_blank" rel="noreferrer" className="text-link">{t('Open')} {t(cv.label)} PDF</a>
          </div>
          <p className="small-note">{t("PDF · 2 pages · Updated 1 November 2026")}</p>
        </div>
        <div className="cv-preview">
          <div className="cv-preview-heading"><span>{t("CV preview")}</span><span>{t(cv.label)}</span></div>
          <a href={cv.file} target="_blank" rel="noreferrer" aria-label={t('Open') + ' ' + t(cv.label) + ' PDF'} className="cv-page-link">
            <img src={'/cv-preview/' + language.toLowerCase() + '-' + page + '.png'} alt={t(cv.label) + ' ' + t('CV preview') + ', ' + t('page') + ' ' + page} width="744" height="1053" loading="lazy" />
          </a>
          <div className="cv-page-controls">
            <button type="button" onClick={() => setPage(page - 1)} disabled={page === 1} aria-label={t('Previous CV page')}>{t("Previous")}</button>
            <span aria-live="polite">{page} / 2</span>
            <button type="button" onClick={() => setPage(page + 1)} disabled={page === 2} aria-label={t('Next CV page')}>{t("Next")}</button>
          </div>
          <p className="small-note">{t("Click the preview to read the full-size PDF.")}</p>
        </div>
      </div>
    </section>
  );
}
