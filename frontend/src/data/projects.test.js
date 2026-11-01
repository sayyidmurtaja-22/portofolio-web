import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { PROJECTS } from './projects.js';
import { INDONESIAN } from './translations.js';

test('all twelve project URLs have unique stable IDs', () => {
  assert.deepEqual(PROJECTS.map(({ id }) => id), [
    'marinetech', 'aws', 'biosfer', 'rag', 'detect', 'panembangan',
    'kesatria-lms', 'task-management', 'portfolio', 'mangrove', 'webgis-3d', 'deskpulse',
  ]);
  assert.equal(new Set(PROJECTS.map(({ id }) => id)).size, 12);
});

test('each project has translated descriptions, features, contributions and limits', () => {
  for (const project of PROJECTS) {
    assert.ok(project.features.length > 0, project.id);
    for (const text of [project.desc, project.tag, ...project.features, project.contribution, project.limitations]) {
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
  assert.match(project.limitations, /fixed sample detections/);
  assert.match(project.limitations, /placeholder acknowledgements/);
});
