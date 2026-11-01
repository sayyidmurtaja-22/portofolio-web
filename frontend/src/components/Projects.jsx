import { useLanguage } from '../LanguageContext';
import React, { useState } from 'react';

import ProjectGallery from './ProjectGallery';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';


function ProjectItem({ project, index, onViewScreenshots }) {
  const { t } = useLanguage();
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <article id={'project-' + project.id} className="project-item">
      {project.image && !imageFailed && <Link to={'/projects/' + project.id} aria-label={t('View project') + ': ' + project.fullTitle}><img src={project.image} alt={t('Screenshot') + ': ' + project.fullTitle} className="project-image" loading="lazy" width="800" height="500" onError={() => setImageFailed(true)} /></Link>}
      <div>
        <div className="project-meta"><span className="project-number">{String(index + 1).padStart(2, '0')}</span><span>{t(project.tag)}</span></div>
        <h3><Link to={'/projects/' + project.id}>{project.fullTitle}</Link></h3>
        {project.status && <p className="project-status">{t(project.status)}</p>}
        <p>{t(project.desc)}</p>
        <div className="project-stack">{project.stack}</div>
        <div className="project-actions">
          <Link to={'/projects/' + project.id} className="text-link">{t('View project')}</Link>
          {project.screenshots && <button type="button" aria-label={t('View screenshots') + ': ' + project.title} onClick={() => onViewScreenshots(project)} className="text-link">{t('View screenshots')} ({project.screenshots.length})</button>}
          {project.url && <a href={project.url} target="_blank" rel="noreferrer" className="text-link">{t("Visit website")}</a>}
          {project.repo && <a href={project.repo} target="_blank" rel="noreferrer" className="text-link">{t("View code")}</a>}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState(null);
  return (
    <section id="projects" className="projects-section section-shell section-space">
      <div className="section-heading"><div><p className="section-label">{t("Projects")}</p><h2>{t("A closer look")}<br /><em>{t("at my work.")}</em></h2></div><p>{t("Client websites, data apps, and learning projects. Each one explains what it does, the tools I used, and my contribution.")}</p></div>
      <div className="project-featured">{PROJECTS.slice(0, 2).map((project, index) => <ProjectItem key={project.id} project={project} index={index} onViewScreenshots={setSelectedProject} />)}</div>
      <div className="project-list">{PROJECTS.slice(2).map((project, index) => <ProjectItem key={project.id} project={project} index={index + 2} onViewScreenshots={setSelectedProject} />)}</div>
      {selectedProject && <ProjectGallery key={selectedProject.id} project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
