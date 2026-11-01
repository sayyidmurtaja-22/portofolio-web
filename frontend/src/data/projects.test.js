import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { PROJECTS } from './projects.js';
import { INDONESIAN } from './translations.js';
import { EXPERIENCE } from './profile.js';

test('all twelve project URLs have unique stable IDs', () => {
  assert.deepEqual(PROJECTS.map(({ id }) => id), [
    'marinetech', 'aws', 'biosfer', 'rag', 'detect', 'panembangan',
    'kesatria-lms', 'task-management', 'portfolio', 'mangrove', 'webgis-3d', 'deskpulse',
  ]);
  assert.equal(new Set(PROJECTS.map(({ id }) => id)).size, 12);
});

test('seven enriched projects and five legacy projects have complete bilingual copy', () => {
  assert.deepEqual(PROJECTS.filter(p => p.overview).map(p => p.id), [
    'marinetech', 'aws', 'rag', 'detect', 'kesatria-lms', 'portfolio', 'deskpulse',
  ]);
  for (const project of PROJECTS) {
    const details = project.overview
      ? [project.overview, ...['implementation', 'workflow', 'technologies'].flatMap(field => {
          assert.ok(project[field]?.length > 0, `${project.id}: ${field}`);
          return project[field];
        })]
      : project.features;
    assert.ok(details?.length > 0, project.id);
    for (const text of [project.desc, project.tag, ...details, project.contribution, project.limitations]) {
      assert.ok(text?.trim(), project.id);
      assert.ok(INDONESIAN[text]?.trim(), `${project.id}: ${text}`);
      assert.notEqual(INDONESIAN[text], text, `${project.id}: untranslated prose`);
    }
  }
});

test('every listed screenshot exists and has a translated caption', () => {
  for (const project of PROJECTS) {
    const images = [...(project.screenshots || [])];
    if (project.image) images.push({ src: project.image, label: project.fullTitle });
    for (const { src, label } of images) {
      assert.ok(existsSync(new URL('../../public' + src, import.meta.url)), src);
      assert.ok(label);
    }
    for (const { label } of project.screenshots || []) assert.ok(INDONESIAN[label], label);
  }
});

test('DeskPulse explicitly remains in development without fabricated public links', () => {
  const project = PROJECTS.find(({ id }) => id === 'deskpulse');
  assert.equal(project.status, 'On Development');
  assert.equal(INDONESIAN[project.status], 'Dalam Pengembangan');
  assert.ok(!project.url && !project.repo && !project.image && !project.screenshots);
  assert.match(project.limitations, /keyword-based templates/);
  for (const pattern of [/fixed (sample|example) detections/, /not model inference/, /in memory/, /sync.*placeholders/, /integrations.*incomplete/]) {
    assert.match(project.limitations, pattern);
  }
  const translated = INDONESIAN[project.limitations];
  for (const pattern of [/kata kunci/, /deteksi tetap/, /bukan inferensi/, /dalam memori/, /bukan sinkronisasi persisten/, /integrasi.*belum selesai/]) {
    assert.match(translated, pattern);
  }
});

test('Platform E-Learning exposes only generic contributions and no project media', () => {
  const project = PROJECTS.find(p => p.id === 'kesatria-lms');
  assert.equal(project.title, 'Platform E-Learning');
  assert.equal(project.fullTitle, 'Platform E-Learning');
  assert.ok(!project.image && !project.screenshots && !project.repo && !project.url && !project.status);
  const { id, ...publicFields } = project;
  // Training certificate metadata is unrelated to this project and remains unchanged.
  const publicCopy = JSON.stringify([publicFields, INDONESIAN, EXPERIENCE]);
  assert.doesNotMatch(publicCopy, /kesatria|wiratek|voucher|invoice|superadmin|\bmentor\b|PostgreSQL schemas|skema PostgreSQL/i);
  for (const file of ['kesatria-home.png', 'kesatria-program.png']) {
    assert.equal(existsSync(new URL('../../public/projects/' + file, import.meta.url)), false);
  }
});

test('revised copy retains model, attribution and historical-service boundaries', () => {
  const byId = Object.fromEntries(PROJECTS.map(p => [p.id, p]));
  assert.match(byId.aws.overview, /Automatic Weather Station/);
  assert.doesNotMatch(JSON.stringify(byId.aws), /Amazon/);
  assert.match(byId.aws.contribution, /collaborator/);
  assert.match(byId.rag.contribution, /not a claim of sole authorship/);
  assert.match(byId.detect.desc, /gurame/);
  assert.match(byId.detect.contribution, /training.*not claimed/);
  assert.doesNotMatch(JSON.stringify([byId.detect, INDONESIAN]), /\bProvider\b/);
  assert.match(byId.portfolio.implementation.join(' '), /earlier.*not a working email service/);
  for (const project of PROJECTS.filter(p => p.overview)) {
    assert.doesNotMatch(JSON.stringify(project), /portfolio-project-briefs|commit|snapshot|branch|[a-f0-9]{40}/i);
  }
  for (const file of ['About.jsx', 'Skills.jsx', 'Experience.jsx']) {
    const source = readFileSync(new URL('../components/' + file, import.meta.url), 'utf8');
    assert.doesNotMatch(source, /voucher|invoice|superadmin|Provider|Kesatria|Wiratek|I built a chatbot/);
  }
});
