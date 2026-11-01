import { useLanguage } from '../LanguageContext';
import React, { useState } from 'react';

import ProjectGallery from './ProjectGallery';

const PROJECTS = [
  {
    id: 'marinetech',
    tag: 'Marine research catalog',
    image: '/projects/martech.png',
    title: 'Marine Tech',
    fullTitle: 'Marine Tech Corporate Profile & Research Hub',
    desc: 'I built a marine research website and catalog. Visitors can search by title, author, tag, and category. This public version stores research entries in the browser using localStorage.',
    stack: 'React · Tailwind CSS · localStorage',
    url: 'https://marinetech-eta.vercel.app/',
    repo: 'https://github.com/sayyidmurtaja-22/marinetech',
  },
  {
    id: 'aws',
    tag: 'Weather data dashboard',
    image: '/projects/aws.png',
    title: 'AWS Weather',
    fullTitle: 'Automatic Weather Station Monitoring Dashboard',
    desc: 'I turn Automatic Weather Station data into charts, measurement history, and export files. The dashboard connects to MySQL through Prisma and includes user management.',
    stack: 'Next.js · React · Prisma · MySQL · Recharts',
    url: 'https://www.teknosea.my.id/',
    repo: 'https://github.com/sayyidmurtaja-22/Monitoring-Website',
  },
  {
    id: 'biosfer',
    tag: 'Client website · 2025',
    image: '/projects/biosfer-home.png',
    screenshots: [
      { src: '/projects/biosfer-home.png', label: 'Biosfer home' },
      { src: '/projects/biosfer-services.png', label: 'Services and solutions' },
      { src: '/projects/biosfer-about.png', label: 'Company history' },
    ],
    title: 'Biosfer Saintek',
    fullTitle: 'Biosfer Saintek Company Website',
    desc: 'I built a company website with service pages and contact forms. My work included page layouts and plugin setup for security, performance, and basic SEO.',
    stack: 'WordPress · Elementor',
    url: 'https://biosfersaintek.com/',
  },
  {
    id: 'rag',
    tag: 'Academic assistant · 2026',
    image: '/projects/chatbot-home.png',
    screenshots: [
      { src: '/projects/chatbot-home.png', label: 'Chatbot home' },
      { src: '/projects/chatbot-chat.png', label: 'Academic chat' },
      { src: '/projects/chatbot-request.png', label: 'Transcript request form' },
    ],
    title: 'Intelligent Academic',
    fullTitle: 'Intelligent Academic Assistant',
    desc: 'A RAG chatbot that retrieves context from university documents split into 512-token chunks. I also built real-time WebSocket chat and request forms for transcripts and student status letters.',
    stack: 'Python · Flask · LlamaIndex · Groq · HuggingFace embeddings · SQLite · Flask-SocketIO',
    url: null,
  },
  {
    id: 'detect',
    tag: 'Mobile · AI',
    image: '/projects/detection-home.png',
    screenshots: [
      { src: '/projects/detection-home.png', label: 'Detection home and history' },
      { src: '/projects/detection-settings.png', label: 'Model settings' },
      { src: '/projects/detection-scan.png', label: 'Image scanning' },
      { src: '/projects/detection-result.png', label: 'Detection and counting results' },
    ],
    title: 'Real-Time AI',
    fullTitle: 'AI Object Detection App',
    desc: 'A mobile app that detects and counts objects through the camera. I connected a TensorFlow Lite model and used Provider to manage the app state.',
    stack: 'Flutter · Dart · TensorFlow Lite · Provider',
    url: null,
  },
  {
    id: 'panembangan',
    tag: 'Client website · 2025',
    image: '/projects/panembangan-home.png',
    screenshots: [
      { src: '/projects/panembangan-home.png', label: 'Panembangan home' },
      { src: '/projects/panembangan-destinations.png', label: 'Tourism destinations' },
      { src: '/projects/panembangan-about.png', label: 'Village profile' },
      { src: '/projects/panembangan-map.png', label: 'Attraction details and map' },
    ],
    title: 'Desa Wisata',
    fullTitle: 'Desa Wisata Panembangan Website',
    desc: 'A tourism website for destinations and tour packages. I added interactive maps, WhatsApp links, and inquiry forms so visitors can contact the village team.',
    stack: 'WordPress · Elementor',
    url: null,
  },
  {
    id: 'kesatria-lms', tag: 'Internship · Learning platform',
    image: '/projects/kesatria-home.png',
    screenshots: [
      { src: '/projects/kesatria-home.png', label: 'Kesatria Academy public home' },
      { src: '/projects/kesatria-program.png', label: 'Public bootcamp program' },
    ],
    title: 'Kesatria LMS', fullTitle: 'Kesatria LMS',
    desc: 'During my internship at Wiratek Solusi Asia, I developed voucher logic, invoices, payment workflows, and role-based access for Kesatria LMS. I also built responsive pages for students, mentors, and superadmins, with transaction history and language support. The screenshots show public pages.',
    stack: 'NestJS · PostgreSQL · Handlebars · Tailwind CSS · JavaScript', url: null,
  },
  {
    id: 'task-management', tag: 'Web app · Technical assessment',
    title: 'Task Management', fullTitle: 'Task Management',
    desc: 'A task management app with Kanban boards, task dependencies, and access rules. Audit logs record activity in the app.',
    stack: 'Next.js · TypeScript · Hono · Prisma · PostgreSQL', url: null,
  },
  {
    id: 'portfolio', tag: 'Personal website',
    image: '/projects/portfolio-home.png',
    screenshots: [
      { src: '/projects/portfolio-home.png', label: 'Previous portfolio design' },
      { src: '/projects/portfolio-resume.png', label: 'Previous CV preview design' },
    ],
    title: 'Personal Portfolio', fullTitle: 'Personal Portfolio Website',
    desc: 'This website presents my projects, skills, and experience. It includes CVs in two languages, page previews, and project screenshot galleries. The gallery documents the previous design.',
    stack: 'React · Vite · Tailwind CSS', url: 'https://murtaja-portofolio.vercel.app/',
  },
  {
    id: 'mangrove', tag: 'Geospatial data · WebGIS',
    title: 'Mangrove Density', fullTitle: 'Mangrove Density WebGIS',
    desc: 'An interactive map of mangrove density. I use CodeIgniter to manage the data and Leaflet to display it on the map.',
    stack: 'PHP · CodeIgniter · Leaflet', url: null,
  },
  {
    id: 'webgis-3d', tag: 'Geospatial data · 3D visualization',
    image: '/projects/webgis-home.png',
    screenshots: [
      { src: '/projects/webgis-home.png', label: '3D map and building controls' },
      { src: '/projects/webgis-flood.png', label: 'Illustrative flood scenario controls' },
    ],
    title: '3D WebGIS', fullTitle: '3D WebGIS and Flood Visualization',
    desc: 'A 3D building map with search, distance measurement, and map layer controls. Flood scenarios are included for visual exploration, not for prediction.',
    stack: 'HTML · CSS · JavaScript · GeoJSON', url: 'https://murtaja-webgis3d.vercel.app/',
  },
];

function ProjectItem({ project, index, onViewScreenshots }) {
  const { t } = useLanguage();
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <article id={'project-' + project.id} className="project-item">
      {project.image && !imageFailed && <img src={project.image} alt={t('Screenshot') + ': ' + project.fullTitle} className="project-image" loading="lazy" width="800" height="500" onError={() => setImageFailed(true)} />}
      <div>
        <div className="project-meta"><span className="project-number">{String(index + 1).padStart(2, '0')}</span><span>{t(project.tag)}</span></div>
        <h3>{project.fullTitle}</h3>
        <p>{t(project.desc)}</p>
        <div className="project-stack">{project.stack}</div>
        <div className="project-actions">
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
