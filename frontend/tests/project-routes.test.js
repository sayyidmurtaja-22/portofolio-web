import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
const { default: App } = await server.ssrLoadModule('/src/App.jsx');
const { LanguageProvider } = await server.ssrLoadModule('/src/LanguageContext.jsx');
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
  assert.equal((html.match(/class="project-item"/g) || []).length, 12);
  for (const project of PROJECTS) {
    const href = `href="/projects/${project.id}"`;
    assert.equal(html.split(href).length - 1, project.image ? 3 : 2, project.id);
    assert.ok(html.includes(`<h3><a ${href}>${escape(project.fullTitle)}</a></h3>`), project.id);
  }
});

test('every direct project route renders its own bilingual content and home anchors', () => {
  for (const project of PROJECTS) for (const language of ['en', 'id']) {
    const html = render(`/projects/${project.id}`, language);
    assert.ok(html.includes(`data-project="${project.id}"`), project.id);
    assert.ok(html.includes(`<h1>${escape(project.fullTitle)}</h1>`), project.id);
    for (const text of [project.desc, ...project.features, project.contribution, project.limitations]) {
      assert.ok(html.includes(escape(language === 'id' ? INDONESIAN[text] : text)), `${project.id}: ${text}`);
    }
    assert.ok(html.includes(`href="/#project-${project.id}"`), project.id);
    assert.ok(html.includes('href="/#resume"'));
    assert.ok(html.includes('href="/#home"'));
    assert.equal((html.match(/<h1>/g) || []).length, 1);
    assert.ok(!html.includes('class="project-item"'));
    if (project.status) assert.ok(html.includes(language === 'id' ? 'Dalam Pengembangan' : 'On Development'));
  }
});

test('unknown project and route show a translated recovery link', () => {
  for (const path of ['/projects/missing-project', '/projects', '/missing-page']) {
    assert.ok(render(path).includes('<h1>Project not found</h1>'));
    const html = render(path, 'id');
    assert.ok(html.includes('<h1>Proyek tidak ditemukan</h1>'));
    assert.ok(html.includes('href="/#projects"'));
  }
});

test('gallery controls remain separate from detail links and missing screenshots are explained', () => {
  const home = render('/');
  assert.equal((home.match(/aria-label="View screenshots:/g) || []).length, 7);
  for (const project of PROJECTS) {
    const html = render(`/projects/${project.id}`);
    if (project.image || project.screenshots) assert.ok(html.includes('class="project-detail-section project-detail-screenshots"'));
    else assert.ok(html.includes('Screenshots are not available for this project yet.'));
    if (project.url) assert.ok(html.includes(`href="${escape(project.url)}" target="_blank"`));
    if (project.repo) assert.ok(html.includes(`href="${escape(project.repo)}" target="_blank"`));
  }
});
