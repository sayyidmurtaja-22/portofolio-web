import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
const { default: App } = await server.ssrLoadModule('/src/App.jsx');
const { LanguageProvider } = await server.ssrLoadModule('/src/LanguageContext.jsx');
const { CERTIFICATES } = await server.ssrLoadModule('/src/data/profile.js');
const { PROJECTS } = await server.ssrLoadModule('/src/data/projects.js');
const { INDONESIAN } = await server.ssrLoadModule('/src/data/translations.js');
after(() => server.close());

function render(path, language = 'en') {
  globalThis.localStorage = { getItem: () => language };
  try {
    return renderToStaticMarkup(React.createElement(MemoryRouter, { initialEntries: [path] },
      React.createElement(LanguageProvider, null, React.createElement(App))));
  } finally {
    delete globalThis.localStorage;
  }
}

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#x27;');

test('home links every project title, image and detail action to its own route', () => {
  const html = render('/');
  assert.equal((html.match(/class="project-item"/g) || []).length, 9);
  for (const project of PROJECTS) {
    const href = `href="/projects/${project.id}"`;
    assert.equal(html.split(href).length - 1, project.image ? 3 : 2, project.id);
    assert.ok(html.includes(`<h3><a ${href}>${escape(project.fullTitle)}</a></h3>`), project.id);
  }
  const featured = html.match(/class="project-featured">(.*?)<\/div><section class="project-development"/)?.[1] || '';
  assert.ok(featured.includes('id="project-aws"'));
  assert.ok(featured.includes('id="project-webgis-3d"'));
  assert.ok(!featured.includes('id="project-marinetech"'));
});

test('every direct project route renders its own bilingual content and home anchors', () => {
  for (const project of PROJECTS) for (const language of ['en', 'id']) {
    const html = render(`/projects/${project.id}`, language);
    assert.ok(html.includes(`data-project="${project.id}"`), project.id);
    assert.ok(html.includes(`<h1>${escape(project.fullTitle)}</h1>`), project.id);
    const details = project.overview
      ? [project.overview, ...project.implementation, ...project.workflow, ...project.technologies]
      : project.features;
    for (const text of [project.desc, ...details, project.contribution, project.limitations]) {
      assert.ok(html.includes(escape(language === 'id' ? INDONESIAN[text] : text)), `${project.id}: ${text}`);
    }
    assert.ok(html.includes(`href="/#project-${project.id}"`), project.id);
    assert.ok(html.includes('href="/#resume"'));
    assert.ok(html.includes('href="/#home"'));
    assert.equal((html.match(/<h1>/g) || []).length, 1);
    assert.ok(!html.includes('class="project-item"'));
    if (project.status) assert.ok(html.includes(language === 'id' ? INDONESIAN[project.status] : project.status));
  }
});

test('unknown and removed project routes show a translated recovery link', () => {
  for (const path of ['/projects/missing-project', '/projects/mangrove', '/projects/portfolio', '/projects/deskpulse', '/projects', '/missing-page']) {
    assert.ok(render(path).includes('<h1>Project not found</h1>'), path);
    const html = render(path, 'id');
    assert.ok(html.includes('<h1>Proyek tidak ditemukan</h1>'), path);
    assert.ok(html.includes('href="/#projects"'), path);
  }
});

test('gallery controls remain separate from detail links and missing screenshots are explained', () => {
  const home = render('/');
  assert.equal((home.match(/aria-label="View screenshots:/g) || []).length, 6);
  for (const project of PROJECTS) {
    const html = render(`/projects/${project.id}`);
    if (project.image || project.screenshots) assert.ok(html.includes('class="project-detail-section project-detail-screenshots"'));
    else assert.ok(html.includes('Screenshots are not available for this project yet.'));
    if (project.url) assert.ok(html.includes(`href="${escape(project.url)}" target="_blank"`));
    if (project.repo) assert.ok(html.includes(`href="${escape(project.repo)}" target="_blank"`));
  }
});

test('enriched routes render six ordered sections while three legacy routes keep their fallback', () => {
  for (const project of PROJECTS) for (const language of ['en', 'id']) {
    const html = render(`/projects/${project.id}`, language);
    const headings = project.overview
      ? ['Project overview', 'Personal contribution', 'Technical implementation', 'Workflow', 'Technologies and their roles', 'Status and documentation', 'Screenshots']
      : ['What it does', 'Contribution', 'Technology', 'Scope and limitations', 'Screenshots'];
    assert.deepEqual([...html.matchAll(/<h2>(.*?)<\/h2>/g)].map(match => match[1]),
      headings.map(text => language === 'id' ? INDONESIAN[text] : text), project.id);
  }
});

test('Platform E-Learning retains its route without images or a gallery in either language', () => {
  for (const language of ['en', 'id']) {
    const html = render('/projects/kesatria-lms', language);
    assert.ok(html.includes('<h1>Platform E-Learning</h1>'));
    assert.ok(!html.includes('<img'));
    const screenshots = html.match(/<section class="project-detail-section project-detail-screenshots">(.*?)<\/section>/)[1];
    assert.ok(!screenshots.includes('<button'));
    assert.doesNotMatch(html, /kesatria-(home|program)|voucher|invoice|superadmin/i);
    const home = render('/', language);
    assert.ok(home.includes('href="/projects/kesatria-lms">Platform E-Learning</a>'));
    assert.doesNotMatch(home, /kesatria-(home|program)/i);
    assert.ok(home.includes('href="/CV_Final_Muhammad_Sayyid_Murtaja_EN.pdf"'));
  }
});

test('Skills section separates JavaScript and GeoJSON with implemented code highlights in EN and ID', () => {
  for (const language of ['en', 'id']) {
    const html = render('/', language);
    assert.ok(html.includes('data-capability="javascript"'), language);
    assert.ok(html.includes('data-capability="geojson"'), language);
    assert.ok(html.includes('function haversine(a, b)'), language);
    assert.ok(html.includes('function contains(p, g)'), language);
    assert.ok(html.includes('fill-extrusion-height'), language);
    assert.ok(html.includes('buildings.geojson'), language);
    assert.doesNotMatch(html, /Talo Workstream|Mangrove Density|talo-dashboard\.png/i, language);
  }
  const idHtml = render('/', 'id');
  assert.ok(idHtml.includes(escape('GeoJSON & Data Spasial 3D')));
  assert.ok(idHtml.includes(escape('Algoritma Spasial & Logika Klien')));
  assert.ok(idHtml.includes('Buka demo live 3D WebGIS'));
});

test('Certificates section includes Dicoding SDD with Kiro and Kesatria Backend certificates with valid PDF files in EN and ID', () => {
  assert.equal(CERTIFICATES.length, 11);
  const dicoding = CERTIFICATES[0];
  assert.equal(dicoding.id, 'dicoding-sdd-kiro');
  assert.equal(dicoding.category, 'Training');
  assert.equal(dicoding.file, '/sertif/dicoding-spec-driven-development-kiro.pdf');
  assert.equal(dicoding.verifyUrl, 'https://www.dicoding.com/certificates/2VX3V549QPYQ');

  const kesatria = CERTIFICATES[1];
  assert.equal(kesatria.id, 'kesatria-backend-node-express');
  assert.equal(kesatria.category, 'Training');
  assert.equal(kesatria.file, '/sertif/kesatria-backend-node-express.pdf');

  for (const item of CERTIFICATES) {
    assert.ok(existsSync(new URL(`../public${item.file}`, import.meta.url)), item.file);
  }

  const enHtml = render('/', 'en');
  assert.ok(enHtml.includes('11 certificates from training and teaching assistance.'));
  assert.ok(enHtml.includes(escape('Spec-Driven Development with Kiro')));
  assert.ok(enHtml.includes(escape('Dicoding Indonesia · AWS · 4 December 2026')));
  assert.ok(enHtml.includes(escape('Certificate of Competency Completion · 10 hours · ID: 2VX3V549QPYQ · Valid until 4 December 2029.')));
  assert.ok(enHtml.includes('href="/sertif/dicoding-spec-driven-development-kiro.pdf"'));
  assert.ok(enHtml.includes('href="https://www.dicoding.com/certificates/2VX3V549QPYQ"'));
  assert.ok(enHtml.includes('>Verify certificate</a>'));
  assert.ok(enHtml.includes(escape('Backend Development with Node.js & Express')));
  assert.ok(enHtml.includes(escape('Certificate of Participation · Starter Class · No. KSA-KC-0010.')));
  assert.ok(enHtml.includes('href="/sertif/kesatria-backend-node-express.pdf"'));

  const idHtml = render('/', 'id');
  assert.ok(idHtml.includes('11 sertifikat pelatihan dan asisten akademik.'));
  assert.ok(idHtml.includes(escape('Spec-Driven Development dengan Kiro')));
  assert.ok(idHtml.includes(escape('Dicoding Indonesia · AWS · 4 Desember 2026')));
  assert.ok(idHtml.includes(escape('Sertifikat Kompetensi Kelulusan · 10 jam · ID: 2VX3V549QPYQ · Berlaku hingga 4 Desember 2029.')));
  assert.ok(idHtml.includes('>Verifikasi sertifikat</a>'));
  assert.ok(idHtml.includes(escape('Backend Development dengan Node.js & Express')));
  assert.ok(idHtml.includes(escape('Sertifikat Partisipasi · Starter Class · No. KSA-KC-0010.')));
});
