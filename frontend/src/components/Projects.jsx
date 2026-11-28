import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import { PROJECTS } from '../data/projects';
import { usePageTransition } from '../motion/TransitionOverlay';
import BracketHeading from '../motion/BracketHeading';
import PillButton from '../motion/PillButton';
import ProjectGallery from './ProjectGallery';

const ORBIT_IDS = ['gaplab', 'aws', 'webgis-3d', 'rag'];

function ProjectItem({ project, index, onViewScreenshots }) {
  const { t } = useLanguage();
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <article id={'project-' + project.id} className="project-item">
      {project.image && !imageFailed && (
        <Link to={'/projects/' + project.id} aria-label={t('View project') + ': ' + project.fullTitle}>
          <img
            src={project.image}
            alt={t('Screenshot') + ': ' + project.fullTitle}
            className="project-image"
            loading="lazy"
            width="800"
            height="500"
            onError={() => setImageFailed(true)}
          />
        </Link>
      )}
      <div>
        <div className="project-meta">
          <span className="project-number">[{String(index + 1).padStart(2, '0')}]</span>
          <span>{t(project.tag)}</span>
        </div>
        <h3>
          <Link to={'/projects/' + project.id}>{project.fullTitle}</Link>
        </h3>
        {project.status && <p className="project-status">{t(project.status)}</p>}
        <p>{t(project.desc)}</p>
        <div className="project-stack">{project.stack}</div>
        <div className="project-actions">
          <Link to={'/projects/' + project.id} className="text-link">
            {t('View project')}
          </Link>
          {project.screenshots && (
            <button
              type="button"
              aria-label={t('View screenshots') + ': ' + project.title}
              onClick={() => onViewScreenshots(project)}
              className="text-link"
            >
              {t('View screenshots')} ({project.screenshots.length})
            </button>
          )}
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
      </div>
    </article>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { runWipe } = usePageTransition();
  const [selectedProject, setSelectedProject] = useState(null);
  const [orbitIndex, setOrbitIndex] = useState(0);

  const orbitProjects = useMemo(
    () => ORBIT_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean),
    []
  );
  const activeOrbit = orbitProjects[orbitIndex] || orbitProjects[0];

  const developmentProjects = PROJECTS.filter((project) => project.id === 'gaplab');
  const otherProjects = PROJECTS.slice(2).filter((project) => project.id !== 'gaplab');

  const stepOrbit = (delta) => {
    setOrbitIndex((prev) => (prev + delta + orbitProjects.length) % orbitProjects.length);
  };

  const openOrbitDetail = (project) => {
    runWipe(() => navigate('/projects/' + project.id));
  };

  const getOrbitStyle = (idx) => {
    const count = orbitProjects.length;
    let offset = idx - orbitIndex;
    if (offset > count / 2) offset -= count;
    if (offset < -count / 2) offset += count;

    if (offset === 0) {
      return {
        transform: 'translate3d(0, 0, 0) scale(1)',
        filter: 'blur(0px)',
        opacity: 1,
        zIndex: 5,
      };
    }
    if (Math.abs(offset) === 1) {
      return {
        transform: `translate3d(${offset * 52}%, 4%, -180px) scale(0.74)`,
        filter: 'blur(3.5px)',
        opacity: 0.62,
        zIndex: 3,
      };
    }
    return {
      transform: `translate3d(${Math.sign(offset) * 78}%, 10%, -320px) scale(0.5)`,
      filter: 'blur(7px)',
      opacity: 0.16,
      zIndex: 1,
      pointerEvents: 'none',
    };
  };

  return (
    <section
      id="projects"
      className="projects-section section-space"
      data-theme-section="light"
    >
      <div className="section-shell">
        <div className="section-heading">
          <div>
            <BracketHeading as="p" className="section-label">
              {t('Projects')}
            </BracketHeading>
            <h2>
              {t('A closer look')}
              <br />
              <em>{t('at my work.')}</em>
            </h2>
          </div>
          <p>
            {t('Client websites, data apps, and learning projects. Each one explains what it does, the tools I used, and my contribution.')}
          </p>
        </div>

        <div
          className="orbit-showcase"
          role="region"
          aria-label={t('Featured showcase')}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') {
              event.preventDefault();
              stepOrbit(1);
            } else if (event.key === 'ArrowLeft') {
              event.preventDefault();
              stepOrbit(-1);
            }
          }}
        >
          <div className="orbit-header">
            <p className="orbit-counter" aria-live="polite">
              {String(orbitIndex + 1).padStart(2, '0')} · {String(orbitProjects.length).padStart(2, '0')}
            </p>
            <h3 className="orbit-title">{activeOrbit.fullTitle}</h3>
            <p className="orbit-desc">{t(activeOrbit.desc)}</p>
          </div>

          <div className="orbit-stage">
            {orbitProjects.map((project, idx) => {
              const isActive = idx === orbitIndex;
              return (
                <div
                  key={project.id}
                  role="button"
                  tabIndex={isActive ? 0 : -1}
                  aria-label={isActive ? t('Open project details') + ': ' + project.fullTitle : project.fullTitle}
                  className={`orbit-card${isActive ? ' is-active' : ''}`}
                  style={getOrbitStyle(idx)}
                  onClick={() => (isActive ? openOrbitDetail(project) : setOrbitIndex(idx))}
                  onKeyDown={(event) => {
                    if (isActive && (event.key === 'Enter' || event.key === ' ')) {
                      event.preventDefault();
                      openOrbitDetail(project);
                    }
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.fullTitle}
                    loading="lazy"
                    width="800"
                    height="500"
                  />
                  <span className="orbit-card__badge">
                    {project.status ? t(project.status) : t(project.tag)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="orbit-controls">
            <button
              type="button"
              className="orbit-arrow"
              aria-label={t('Previous')}
              onClick={() => stepOrbit(-1)}
            >
              ←
            </button>
            <PillButton
              as="button"
              variant="cobalt"
              onClick={() => openOrbitDetail(activeOrbit)}
            >
              {t('Open project details')}
            </PillButton>
            <button
              type="button"
              className="orbit-arrow"
              aria-label={t('Next')}
              onClick={() => stepOrbit(1)}
            >
              →
            </button>
          </div>
        </div>

        <div className="project-featured">
          {PROJECTS.slice(0, 2).map((project, index) => (
            <ProjectItem
              key={project.id}
              project={project}
              index={index}
              onViewScreenshots={setSelectedProject}
            />
          ))}
        </div>

        {developmentProjects.length > 0 && (
          <section className="project-development" aria-labelledby="development-heading">
            <h2 id="development-heading">[ {t('On Development')} ]</h2>
            {developmentProjects.map((project, index) => (
              <ProjectItem
                key={project.id}
                project={project}
                index={index + 2}
                onViewScreenshots={setSelectedProject}
              />
            ))}
          </section>
        )}

        <div className="project-list">
          {otherProjects.map((project, index) => (
            <ProjectItem
              key={project.id}
              project={project}
              index={index + 2 + developmentProjects.length}
              onViewScreenshots={setSelectedProject}
            />
          ))}
        </div>

        {selectedProject && (
          <ProjectGallery
            key={selectedProject.id}
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </div>
    </section>
  );
}
