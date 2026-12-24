import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SERVICE_PLANNING } from '../src/data/service-planning.ts';
import { BRANCHEN_ABLAUF } from '../src/data/branchen-ablauf.ts';
import { INDEXNOW_KEY, changedPaths } from '../scripts/indexnow.mjs';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const manifest = JSON.parse(read('src/route-manifest.json')) as { pages: { path: string; index: boolean }[] };
const indexable = new Set(manifest.pages.filter((page) => page.index).map((page) => page.path));
const slugs = (prefix: string) => [...indexable].filter((path) => path.startsWith(prefix)).map((path) => path.slice(prefix.length)).sort();

test('every service page has its planning block and all links lead to indexable pages', () => {
  assert.deepEqual(Object.keys(SERVICE_PLANNING).sort(), slugs('/leistungen/'));
  for (const [slug, planning] of Object.entries(SERVICE_PLANNING)) {
    assert.ok(planning.separate.length >= 3 && planning.needs.length >= 4 && planning.faqs.length >= 2, slug);
    for (const item of planning.separate) {
      if (item.to) assert.ok(indexable.has(item.to), `${slug}: ${item.to}`);
      assert.notEqual(item.to, `/leistungen/${slug}`, `${slug} verweist auf sich selbst`);
    }
  }
});

test('added questions do not repeat a question that the service page already answers', () => {
  const existing = new Set([...read('src/data/services.tsx').matchAll(/question: '([^']+)'/g)].map((match) => match[1]));
  const added = Object.values(SERVICE_PLANNING).flatMap((planning) => planning.faqs.map((faq) => faq.question));
  assert.equal(new Set(added).size, added.length);
  for (const question of added) assert.ok(!existing.has(question), question);
});

test('every industry page has steps and a cleaning rhythm with valid links', () => {
  assert.deepEqual(Object.keys(BRANCHEN_ABLAUF).sort(), slugs('/branchen/'));
  for (const [slug, ablauf] of Object.entries(BRANCHEN_ABLAUF)) {
    assert.equal(ablauf.steps.length, 4, slug);
    assert.ok(ablauf.rhythm.length >= 4, slug);
    for (const row of ablauf.rhythm) if (row.to) assert.ok(indexable.has(row.to), `${slug}: ${row.to}`);
  }
});

test('the career page names every language of the application form', () => {
  const count = [...read('src/constants/funnelLanguages.ts').matchAll(/\{ id: '/g)].length;
  assert.equal(count, 11);
  const answer = read('src/pages/Karriere.tsx').match(/In elf Sprachen: ([^.]+)\./)?.[1] ?? '';
  assert.equal(answer.split(/, | und /).length, count);
});

test('IndexNow key file matches and only changed pages are reported', () => {
  assert.equal(read(`public/${INDEXNOW_KEY}.txt`), INDEXNOW_KEY);
  const before = { '/a': { hash: '1' }, '/b': { hash: '1' }, '/weg': { hash: '1' } };
  const after = { '/a': { hash: '1' }, '/b': { hash: '2' }, '/neu': { hash: '1' } };
  assert.deepEqual(changedPaths(before, after).sort(), ['/b', '/neu', '/weg']);
});
