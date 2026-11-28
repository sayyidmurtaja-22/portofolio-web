import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import { PROJECTS } from '../data/projects';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { t } = useLanguage();
  const project = PROJECTS.find((entry) => entry.id === slug);
  const [imageIndex, setImageIndex] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);

  if (!project) {
    return (
      <section className="section-shell section-space project-detail" data-theme-section="light">
        <h1>{t('Project not found')}</h1>
        <p className="project-detail-summary">
          {t('This project address does not match the portfolio. Choose a project from the list.')}
        </p>
        <Link to="/#projects" className="text-link">
          {t('Back to projects')}
        </Link>
      </section>
    );
  }

  const screenshots = project.screenshots || (project.image ? [{ src: project.image, label: project.fullTitle }] : []);
  const currentImage = screenshots[imageIndex];
  const moveImage = (direction) => {
    setImageIndex((index) => (index + direction + screenshots.length) % screenshots.length);
    setImageFailed(false);
  };

  return (
    <article
      className="section-shell section-space project-detail"
      data-project={project.id}
      data-theme-section="light"
    >
      <Link to={'/#project-' + project.id} className="text-link project-back">
        ← {t('Back to projects')}
      </Link>
      <header className="project-detail-intro">
        <p className="section-label">[ {t(project.tag)} ]</p>
        <h1>{project.fullTitle}</h1>
        {project.status && <p className="project-status">{t(project.status)}</p>}
        <p className="project-detail-summary">{t(project.desc)}</p>
        <div className="project-actions">
          {project.url && (
            <a href={project.url} target="_blank" rel="noreferrer" className="text-link">
              {t('Visit website')}
            </a>
          )}
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className="text-link">
              {t('View code')}
            </a>
          )}
        </div>
      </header>

      {project.overview ? (
        <>
          <section className="project-detail-section">
            <h2>{t('Project overview')}</h2>
            <p>{t(project.overview)}</p>
          </section>
          <section className="project-detail-section">
            <h2>{t('Personal contribution')}</h2>
            <p>{t(project.contribution)}</p>
          </section>
          {[
            ['Technical implementation', project.implementation],
            ['Workflow', project.workflow],
            ['Technologies and their roles', project.technologies],
          ].map(([heading, items]) => (
            <section key={heading} className="project-detail-section">
              <h2>{t(heading)}</h2>
              <ul>
                {items.map((item) => (
                  <li key={item}>{t(item)}</li>
                ))}
              </ul>
            </section>
          ))}
          <section className="project-detail-section">
            <h2>{t('Status and documentation')}</h2>
            <p>{t(project.limitations)}</p>
          </section>
        </>
      ) : (
        <>
          <section className="project-detail-section">
            <h2>{t('What it does')}</h2>
            <ul>
              {project.features.map((feature) => (
                <li key={feature}>{t(feature)}</li>
              ))}
            </ul>
          </section>
          <section className="project-detail-section">
            <h2>{t('Contribution')}</h2>
            <p>{t(project.contribution)}</p>
          </section>
          <section className="project-detail-section">
            <h2>{t('Technology')}</h2>
            <p>{project.stack}</p>
          </section>
          <section className="project-detail-section">
            <h2>{t(project.status ? 'Progress and limitations' : 'Scope and limitations')}</h2>
            <p>{t(project.limitations)}</p>
          </section>
        </>
      )}

      <section className="project-detail-section project-detail-screenshots">
        <h2>{t('Screenshots')}</h2>
        {screenshots.length ? (
          <div
            className="project-slider"
            role="region"
            aria-label={t('Screenshots')}
            onKeyDown={(event) => {
              if (screenshots.length > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
                event.preventDefault();
                moveImage(event.key === 'ArrowRight' ? 1 : -1);
              }
            }}
          >
            <figure>
              {imageFailed ? (
                <p role="status">
                  {t('This image could not load. Try another screenshot or open the full image.')}
                </p>
              ) : (
                <img
                  key={currentImage.src}
                  src={currentImage.src}
                  alt={t(currentImage.label)}
                  loading="lazy"
                  width="800"
                  height="500"
                  onError={() => setImageFailed(true)}
                />
              )}
              <figcaption aria-live="polite">
                {t(currentImage.label)}
                {screenshots.length > 1 && ` — ${imageIndex + 1} / ${screenshots.length}`}
              </figcaption>
            </figure>
            {screenshots.length > 1 && (
              <div className="project-slider-controls">
                <button
                  type="button"
                  aria-label={t('Previous screenshot')}
                  onClick={() => moveImage(-1)}
                  className="button button-secondary"
                >
                  {t('Previous')}
                </button>
                <button
                  type="button"
                  aria-label={t('Next screenshot')}
                  onClick={() => moveImage(1)}
                  className="button button-secondary"
                >
                  {t('Next')}
                </button>
              </div>
            )}
            <a href={currentImage.src} target="_blank" rel="noreferrer" className="text-link">
              {t('Open full image')}
            </a>
          </div>
        ) : (
          <p>{t('Screenshots are not available for this project yet.')}</p>
        )}
      </section>
    </article>
  );
}
