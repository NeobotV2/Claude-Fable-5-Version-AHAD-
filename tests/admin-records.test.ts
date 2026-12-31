import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

/** Jeder Status, den die Oberfläche anbietet, muss sich auch speichern lassen — und umgekehrt. */
test('the admin offers exactly the statuses the database rules accept', () => {
  const rules = read('firestore.rules');
  const records = read('src/pages/admin/records.ts');

  for (const collection of ['leads', 'offer_leads', 'job_applications']) {
    const allowed = rules.match(new RegExp(`match /${collection}/[\\s\\S]*?validManagedUpdate\\(\\[([^\\]]+)\\]`))?.[1];
    const offered = records.match(new RegExp(`collection: '${collection}',[\\s\\S]*?statuses: \\[([\\s\\S]*?)\\n    \\],`))?.[1];
    assert.ok(allowed && offered, collection);
    assert.deepEqual(
      [...offered.matchAll(/\['([a-z]+)', '[^']+'\]/g)].map((match) => match[1]),
      [...allowed.matchAll(/'([a-z]+)'/g)].map((match) => match[1]),
      collection,
    );
  }
});

test('the admin never asks for more records than the rules allow', () => {
  const allowed = read('firestore.rules').match(/request\.query\.limit <= (\d+)/)?.[1];
  const feed = read('src/pages/admin/feed.ts');
  assert.match(feed, new RegExp(`const PAGE_LIMIT = ${allowed};`));
  // Schon ein Eintrag mehr, und die Datenbank lehnt die ganze Liste ab.
  const limits = [...feed.matchAll(/\blimit\(([^)]*)\)/g)].map((match) => match[1]);
  assert.ok(limits.length > 0 && limits.every((value) => value === 'PAGE_LIMIT'), limits.join());
});
