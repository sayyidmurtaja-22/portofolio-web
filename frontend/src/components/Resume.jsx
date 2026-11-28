import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import BracketHeading from '../motion/BracketHeading';
import PillButton from '../motion/PillButton';

const CVS = {
  EN: {
    label: 'English',
    file: '/CV_Final_Muhammad_Sayyid_Murtaja_EN.pdf',
    pages: 1,
    meta: 'PDF · 1 page · Updated 27 November 2026',
  },
  ID: {
    label: 'Bahasa Indonesia',
    file: '/CV_Final_Muhammad_Sayyid_Murtaja_ID.pdf',
    pages: 1,
    meta: 'PDF · 1 page · Updated 27 November 2026',
  },
};

export default function Resume() {
  const { t } = useLanguage();
  const [language, setLanguage] = useState('EN');
  const [page, setPage] = useState(1);
  const cv = CVS[language];

  return (
    <section id="resume" className="resume-section" data-theme-section="light">
      <div className="section-shell resume-layout">
        <div className="resume-copy">
          <BracketHeading as="p" className="section-label">
            {t('Curriculum vitae')}
          </BracketHeading>
          <h2>
            {t('My experience,')}
            <br />
            <em>{t('in one document.')}</em>
          </h2>
          <p>
            {t('My education, work experience, and projects. Read the preview here or download the full CV in English or Bahasa Indonesia.')}
          </p>
          <label htmlFor="cv-language">{t('CV language')}</label>
          <select
            id="cv-language"
            value={language}
            onChange={(event) => {
              setLanguage(event.target.value);
              setPage(1);
            }}
          >
            <option value="EN">{t('English')}</option>
            <option value="ID">{t('Bahasa Indonesia')}</option>
          </select>
          <div className="action-row">
            <PillButton as="a" href={cv.file} download variant="dark">
              {t('Download')} {t(cv.label)} CV
            </PillButton>
            <a href={cv.file} target="_blank" rel="noreferrer" className="text-link">
              {t('Open')} {t(cv.label)} PDF
            </a>
          </div>
          <p className="small-note" style={{ marginTop: 14 }}>
            {t(cv.meta)}
          </p>
        </div>

        <div className="cv-preview">
          <div className="cv-preview-heading">
            <span>{t('CV preview')}</span>
            <span>{t(cv.label)}</span>
          </div>
          <a
            href={cv.file}
            target="_blank"
            rel="noreferrer"
            aria-label={t('Open') + ' ' + t(cv.label) + ' PDF'}
            className="cv-page-link"
          >
            <img
              src={'/cv-preview/' + language.toLowerCase() + '-' + page + '.png'}
              alt={t(cv.label) + ' ' + t('CV preview') + ', ' + t('page') + ' ' + page}
              width="744"
              height="1053"
              loading="lazy"
            />
          </a>
          <div className="cv-page-controls">
            <button
              type="button"
              onClick={() => setPage(page - 1)}
              disabled={page <= 1}
              aria-label={t('Previous CV page')}
            >
              {t('Previous')}
            </button>
            <span aria-live="polite">
              {page} / {cv.pages}
            </span>
            <button
              type="button"
              onClick={() => setPage(page + 1)}
              disabled={page >= cv.pages}
              aria-label={t('Next CV page')}
            >
              {t('Next')}
            </button>
          </div>
          <p className="small-note">{t('Click the preview to read the full-size PDF.')}</p>
        </div>
      </div>
    </section>
  );
}
