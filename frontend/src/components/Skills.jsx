import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../LanguageContext';
import BracketHeading from '../motion/BracketHeading';

const GITHUB = 'https://github.com/sayyidmurtaja-22';

const JS_CODE_SNIPPET = `// Great-circle distance in meters (app.js)
function haversine(a, b) {
  const R = 6371000, toRad = Math.PI / 180;
  const dLat = (b[1] - a[1]) * toRad;
  const dLon = (b[0] - a[0]) * toRad;
  const h = Math.sin(dLat / 2) ** 2 +
    Math.cos(a[1] * toRad) * Math.cos(b[1] * toRad) *
    Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// Point-in-polygon with hole exclusion (construction-core.js)
function contains(p, g) {
  const polygons = g.type === 'MultiPolygon'
    ? g.coordinates : [g.coordinates];
  return polygons.some((rings) =>
    inRing(p, rings[0]) &&
    !rings.slice(1).some((r) => inRing(p, r))
  );
}`;

const GEOJSON_CODE_SNIPPET = `// Polygon feature from buildings.geojson (972 OSM features)
{
  "type": "Feature",
  "id": 539426295,
  "geometry": {
    "type": "Polygon",
    "coordinates": [[[109.2468077, -7.437555], ...]]
  },
  "properties": {
    "osm_id": 539426295, "building": "house",
    "h": 6.0, "hb": 0.0, "hs": "estimate"
  }
}

// MapLibre 3D extrusion bound to GeoJSON fields (app.js)
{
  id: 'buildings-3d',
  type: 'fill-extrusion',
  source: 'buildings',
  paint: {
    'fill-extrusion-height': ['*', ['get', 'h'], 1.0],
    'fill-extrusion-base': ['get', 'hb'],
    'fill-extrusion-opacity': 0.88
  }
}`;

const SKILL_GROUPS = [
  { label: 'Programming', items: 'TypeScript, JavaScript, Python, PHP, Dart, HTML, CSS' },
  { label: 'Frontend', items: 'React, Next.js, Astro, Tailwind CSS, Handlebars' },
  { label: 'Backend & Data', items: 'Node.js, Express, NestJS, Hono, Bun, Flask, Zod, Better Auth, Drizzle ORM, Prisma ORM, TypeORM, PostgreSQL, MySQL, SQLite, REST APIs' },
  { label: 'Testing', items: 'Playwright (E2E automation), SIT/UAT scenario design, manual functional testing, edge-case test data, defect tracking' },
  { label: 'Geospatial', items: 'MapLibre GL JS, GeoJSON, WGS84, 3D WebGIS' },
  { label: 'AI & Mobile', items: 'RAG, LlamaIndex, Groq, HuggingFace embeddings, Flutter, TensorFlow Lite' },
  { label: 'Tools', items: 'Git, GitHub, GitHub Actions (CI/CD), Docker, Postman, Cloudflare Workers, cPanel, Figma, Visual Studio Code' },
];

export default function Skills() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !sectionRef.current) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.capability-card').forEach((card) => {
        gsap.from(card, {
          y: 36,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="capabilities-section"
      data-theme-section="cobalt"
    >
      <div className="section-shell">
        <div className="capabilities-header">
          <div>
            <BracketHeading as="p" className="section-label" style={{ color: '#c8d6ff' }}>
              {t('Skills in practice')}
            </BracketHeading>
            <h2>
              {t('How I use code')}
              <br />
              <em>{t('in real projects.')}</em>
            </h2>
          </div>
          <p>{t('A closer look at what I built, how the code works, and the tools I used along the way.')}</p>
        </div>

        <div className="capability-deck">
          <article className="capability-card">
            <div className="capability-card__head">
              <span className="capability-card__num">[01]</span>
              <h3 className="capability-card__title">{t('TypeScript Backends & Frontend')}</h3>
              <span className="capability-card__tag">Gaplab · AWS Weather · Kesatria LMS · Marine Tech</span>
            </div>
            <div className="capability-card__body">
              <div className="capability-card__copy">
                <p className="capability-card__summary">
                  {t('I build TypeScript APIs (NestJS, Hono, Bun) on PostgreSQL/MySQL and interactive React, Next.js, and Astro frontends.')}
                </p>
                <p>
                  {t('In Gaplab, I designed the Drizzle ORM data layer on Neon PostgreSQL, wired Hono and Zod routes with typed errors, validated Better Auth session guards, and shipped the static Astro site on Cloudflare Workers.')}
                </p>
                <p>
                  {t('In Marine Tech and AWS Weather, I implemented React search/filtering with')} <code>filter()</code>, <code>includes()</code>, <code>some()</code>, {t('and')} <code>map()</code>, {t('plus SQL weather aggregations with')} <code>AVG()</code>, <code>MIN()</code>, <code>MAX()</code>, {t('and')} <code>SUM()</code> {t('through Prisma.')}
                </p>
                <div className="capability-card__links">
                  <a className="text-link" href={GITHUB + '/marinetech/blob/main/src/pages/ResearchPage.js'} target="_blank" rel="noreferrer">
                    {t('Read the search code on GitHub')}
                  </a>
                  <a className="text-link" href={GITHUB + '/Monitoring-Website/blob/main/app/ExportData/GetDataExport.ts'} target="_blank" rel="noreferrer">
                    {t('Read the data query on GitHub')}
                  </a>
                  <a className="text-link" href="#project-gaplab">
                    {t('See the Gaplab project')}
                  </a>
                </div>
              </div>
              <div className="capability-card__visual">
                <img src="/projects/gaplab-hero.png" alt={t('Gaplab marketing homepage and interactive browser demo')} loading="lazy" width="800" height="500" />
              </div>
            </div>
          </article>

          <article className="capability-card">
            <div className="capability-card__head">
              <span className="capability-card__num">[02]</span>
              <h3 className="capability-card__title">{t('Playwright E2E & Manual QA')}</h3>
              <span className="capability-card__tag">{t('ASABRI YANDU NextGen')}</span>
            </div>
            <div className="capability-card__body">
              <div className="capability-card__copy">
                <p className="capability-card__summary">
                  {t('I combine automated Playwright E2E testing with structured SIT/UAT verification from enterprise functional specifications.')}
                </p>
                <p>
                  {t('Automated end-to-end tests with Playwright for participant registration (multi-step forms, document uploads, approval queue transitions), alongside manual verification.')}
                </p>
                <p>
                  {t('Prepared edge-case bulk-import datasets (duplicate identifiers, invalid formats, empty files, file-size limits) and documented 21 test cases (UC-KEP-013) with Playwright outputs and screenshot evidence.')}
                </p>
                <div className="capability-card__links">
                  <a className="text-link" href="#experience">
                    {t('Read about my work experience')}
                  </a>
                </div>
              </div>
              <div className="capability-card__visual">
                <img src="/projects/gaplab-demo.png" alt={t('Gap-fill code check and automated test feedback')} loading="lazy" width="800" height="500" />
              </div>
            </div>
          </article>

          <article className="capability-card">
            <div className="capability-card__head">
              <span className="capability-card__num">[03]</span>
              <h3 className="capability-card__title">{t('AI & Mobile Integration')}</h3>
              <span className="capability-card__tag">{t('Intelligent Academic Assistant')} · {t('AI Object Detection')}</span>
            </div>
            <div className="capability-card__body">
              <div className="capability-card__copy">
                <p className="capability-card__summary">
                  {t('The academic assistant retrieves document context before streaming an answer through Flask.')}
                </p>
                <p>
                  {t('The project uses LlamaIndex to retrieve context, HuggingFace embeddings to represent document content, and Groq to generate responses. Flask handles the web app, while Flask-SocketIO supports live chat. It also includes request forms for transcripts and student status letters.')}
                </p>
                <p>
                  {t('The Flutter app runs a local TensorFlow Lite model to detect and count gurame.')} {t('The integration covers camera or image input, letterbox preprocessing, detection filtering and result overlays. Settings and result history are stored locally; model training is not claimed.')}
                </p>
                <div className="capability-card__links">
                  <a className="text-link" href="#project-rag">{t('See the chatbot project')}</a>
                  <a className="text-link" href="#project-detect">{t('See the object detection app')}</a>
                </div>
              </div>
              <div className="capability-card__visual">
                <img src="/projects/chatbot-chat.png" alt={t('Academic chat')} loading="lazy" width="800" height="500" />
              </div>
            </div>
          </article>

          <article className="capability-card" data-capability="javascript">
            <div className="capability-card__head">
              <span className="capability-card__num">[04]</span>
              <h3 className="capability-card__title">{t('JavaScript')}</h3>
              <span className="capability-card__tag">{t('3D WebGIS')} · {t('Spatial Algorithms & Client Logic')}</span>
            </div>
            <div className="capability-card__body">
              <div className="capability-card__copy">
                <p className="capability-card__summary">
                  {t('I write vanilla JavaScript for spatial calculations, interactive map controls, and resilient browser data flows without heavy dependencies.')}
                </p>
                <p>
                  {t('In 3D WebGIS, I implemented')} <code>haversine()</code> {t('for multi-point distance measurement, ray-casting')} <code>inRing()</code> {t('and')} <code>contains()</code> {t('for point-in-polygon checks with hole exclusion, and')} <code>applySun()</code> {t('to compute solar altitude and azimuth for dynamic map lighting.')}
                </p>
                <p>
                  {t('I also built an offline-safe loader (')}<code>loadJson()</code>{t(') that falls back from')} <code>fetch()</code> {t('to script injection, keyboard camera shortcuts, and CSV export with formula-injection protection (')}<code>csv()</code>{t(').')}
                </p>
                <div className="capability-card__links">
                  <a className="text-link" href="#project-webgis-3d">{t('See the 3D WebGIS project')}</a>
                  <a className="text-link" href="https://murtaja-webgis3d.vercel.app/" target="_blank" rel="noreferrer">
                    {t('Open live 3D WebGIS')}
                  </a>
                </div>
              </div>
              <figure className="capability-code">
                <figcaption className="capability-code__head">
                  <span className="capability-code__file">webgis3d/assets/js/app.js · construction-core.js</span>
                  <span className="capability-code__lang">JavaScript</span>
                </figcaption>
                <pre><code>{JS_CODE_SNIPPET}</code></pre>
              </figure>
            </div>
          </article>

          <article className="capability-card" data-capability="geojson">
            <div className="capability-card__head">
              <span className="capability-card__num">[05]</span>
              <h3 className="capability-card__title">{t('GeoJSON & 3D Spatial Data')}</h3>
              <span className="capability-card__tag">{t('3D WebGIS')} · MapLibre GL JS · WGS84</span>
            </div>
            <div className="capability-card__body">
              <div className="capability-card__copy">
                <p className="capability-card__summary">
                  {t('I structure, validate, and render WGS84 GeoJSON datasets as interactive 3D buildings, procedural models, and live measurement overlays.')}
                </p>
                <p>
                  {t('The 3D WebGIS loads 972 OpenStreetMap building polygons from')} <code>buildings.geojson</code> {t('and extrudes each footprint in MapLibre GL JS using data-driven')} <code>fill-extrusion</code> {t('rules bound to')} <code>h</code>, <code>hb</code>, {t('and')} <code>building</code> {t('fields in GeoJSON.')}
                </p>
                <p>
                  {t('For custom structures and scenario imports,')} <code>userBuildingCoordinate()</code> {t('projects local meter offsets and heading rotation into closed WGS84 rings, while')} <code>collection()</code> {t('and')} <code>ring()</code> {t('enforce coordinate bounds, non-zero shoelace area, and reject')} <code>crs</code> {t('members from legacy GeoJSON.')}
                </p>
                <div className="capability-card__links">
                  <a className="text-link" href="#project-webgis-3d">{t('See the 3D WebGIS project')}</a>
                  <a className="text-link" href="https://murtaja-webgis3d.vercel.app/" target="_blank" rel="noreferrer">
                    {t('Open live 3D WebGIS')}
                  </a>
                </div>
              </div>
              <div className="capability-visual-stack">
                <figure className="capability-code">
                  <figcaption className="capability-code__head">
                    <span className="capability-code__file">webgis3d/data/buildings.geojson · app.js</span>
                    <span className="capability-code__lang">GeoJSON / MapLibre</span>
                  </figcaption>
                  <pre><code>{GEOJSON_CODE_SNIPPET}</code></pre>
                </figure>
                <div className="capability-card__visual capability-card__visual--compact">
                  <img src="/projects/webgis-home.png" alt={t('3D map and building controls')} loading="lazy" width="800" height="500" />
                </div>
              </div>
            </div>
          </article>
        </div>

        <dl className="skill-matrix" aria-label={t('Technical stack summary')}>
          {SKILL_GROUPS.map((group) => (
            <div key={group.label} className="skill-matrix__row">
              <dt>{t(group.label)}</dt>
              <dd>{group.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
