import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { CERTIFICATES, EXPERIENCE, ORGANISATIONAL } from '../data/profile';
import BracketHeading from '../motion/BracketHeading';

const CERT_CATEGORIES = ['All', 'Training', 'Teaching assistance'];

export default function Experience() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleGroups =
    activeCategory === 'All' ? ['Training', 'Teaching assistance'] : [activeCategory];

  return (
    <section
      id="experience"
      className="experience-section section-space"
      data-theme-section="light"
    >
      <div className="section-shell">
        <div className="section-heading">
          <div>
            <BracketHeading as="p" className="section-label">
              {t('Experience & education')}
            </BracketHeading>
            <h2>
              {t('Where I’ve worked')}
              <br />
              <em>{t('and learned.')}</em>
            </h2>
          </div>
        </div>

        {EXPERIENCE.map((job) => (
          <article key={job.company} className="experience-entry">
            <div>
              <h3>{t(job.company)}</h3>
              <p className="job-role">{t(job.role)}</p>
              <p className="job-period">{t(job.period)}</p>
            </div>
            <div>
              {job.assignments.map((assignment) => (
                <div key={assignment.title} className="job-assignment">
                  <h4>{t(assignment.title)}</h4>
                  <ul>
                    {assignment.points.map((point) => (
                      <li key={point}>{t(point)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        ))}

        <div className="education-row">
          <div>
            <p className="section-label">[ {t('Education')} ]</p>
            <h3>{t('Universitas Jenderal Soedirman')}</h3>
            <p>{t('Bachelor of Marine Science (S.Kel.)')} · {t('GPA: 3.38/4.00')}</p>
            <p>{t('Laboratory teaching assistant for Marine Remote Sensing across 3 parallel classes (A, B, and C) at FPIK Unsoed, covering satellite imagery analysis and spatial data processing.')}</p>
            <p>{t('3rd place, Unsoed Rector’s Cup 2024, futsal.')}</p>
          </div>
          <p className="job-period">{t('August 2022 - August 2026')}</p>
        </div>

        {ORGANISATIONAL.map((org) => (
          <article key={org.organization} className="experience-entry">
            <div>
              <p className="section-label">[ {t('Organisational Experience')} ]</p>
              <h3>{org.organization}</h3>
              <p className="job-role">{t(org.role)}</p>
              <p className="job-period">{t(org.period)}</p>
            </div>
            <div className="job-assignment">
              <ul>
                {org.points.map((point) => (
                  <li key={point}>{t(point)}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}

        <div id="certificates" className="certificates-section">
          <div className="section-heading">
            <div>
              <BracketHeading as="p" className="section-label">
                {t('Training & certificates')}
              </BracketHeading>
              <h2>
                {t('Learning through')}
                <br />
                <em>{t('practice.')}</em>
              </h2>
            </div>
            <p>
              {CERTIFICATES.length}{' '}
              {t('certificates from training and teaching assistance. You can open each original document below.')}
            </p>
          </div>

          <div className="cert-filter-bar" role="group" aria-label={t('Training & certificates')}>
            {CERT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`cert-filter-btn${activeCategory === category ? ' is-active' : ''}`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {t(category)}
              </button>
            ))}
          </div>

          {visibleGroups.map((category) => (
            <div key={category} className="certificate-group">
              <h3>[ {t(category)} ]</h3>
              {CERTIFICATES.filter((certificate) => certificate.category === category).map((certificate) => (
                <article key={certificate.id} className="certificate-row">
                  <div>
                    <h4>{t(certificate.title)}</h4>
                    <p>
                      {certificate.provider} · {t(certificate.date)}
                    </p>
                    <p>{t(certificate.detail)}</p>
                  </div>
                  <div className="certificate-actions">
                    <a
                      href={certificate.file}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={t('Open certificate') + ': ' + t(certificate.title)}
                      className="text-link"
                    >
                      {t('Open certificate')}
                    </a>
                    {certificate.verifyUrl && (
                      <a
                        href={certificate.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={t('Verify certificate') + ': ' + t(certificate.title)}
                        className="text-link"
                      >
                        {t('Verify certificate')}
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
