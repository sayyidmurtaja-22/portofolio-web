import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { PROJECTS } from './projects.js';
import { INDONESIAN } from './translations.js';
import { EXPERIENCE } from './profile.js';

test('all nine project URLs have unique stable IDs with Marine Tech demoted', () => {
  assert.deepEqual(PROJECTS.map(({ id }) => id), [
    'aws', 'webgis-3d', 'rag', 'detect', 'kesatria-lms',
    'biosfer', 'panembangan', 'marinetech', 'gaplab',
  ]);
  assert.equal(new Set(PROJECTS.map(({ id }) => id)).size, 9);
  for (const removed of ['mangrove', 'portfolio', 'deskpulse', 'task-management']) {
    assert.equal(PROJECTS.some(p => p.id === removed), false, `${removed} should be removed`);
  }
  assert.equal(PROJECTS.slice(0, 2).some(p => p.id === 'marinetech'), false);
});

test('six enriched projects and three legacy projects have complete bilingual copy', () => {
  assert.deepEqual(PROJECTS.filter(p => p.overview).map(p => p.id), [
    'aws', 'rag', 'detect', 'kesatria-lms', 'marinetech', 'gaplab',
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

test('Platform E-Learning exposes only generic contributions and no project media', () => {
  const project = PROJECTS.find(p => p.id === 'kesatria-lms');
  assert.equal(project.title, 'Platform E-Learning');
  assert.equal(project.fullTitle, 'Platform E-Learning');
  assert.ok(!project.image && !project.screenshots && !project.repo && !project.url && !project.status);
  const { id, ...publicFields } = project;
  assert.doesNotMatch(JSON.stringify(publicFields), /kesatria|wiratek|voucher|invoice|superadmin|\bmentor\b/i);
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
  for (const project of PROJECTS.filter(p => p.overview)) {
    assert.doesNotMatch(JSON.stringify(project), /portfolio-project-briefs|commit|snapshot|branch|[a-f0-9]{40}/i);
  }
  assert.ok(EXPERIENCE.some(job => job.company === 'Gaplab'));
  assert.ok(EXPERIENCE.some(job => job.company === 'Wiratek Solusi Asia'));
});

test('Gaplab documents co-founder fullstack role, screenshots, and team boundaries', () => {
  const project = PROJECTS.find(p => p.id === 'gaplab');
  assert.equal(project.title, 'Gaplab');
  assert.equal(project.status, 'On Development');
  assert.equal(INDONESIAN[project.status], 'Dalam Pengembangan');
  assert.equal(project.screenshots.length, 3);
  assert.equal(project.image, project.screenshots[0].src);
  assert.equal(project.url, 'https://gaplab.dev/');
  assert.match(project.contribution, /Co-Founder and Product Fullstack Engineer/);
  assert.match(project.limitations, /do not claim ownership/);
});
