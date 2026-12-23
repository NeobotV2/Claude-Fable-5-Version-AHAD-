import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

async function loadTeaser(): Promise<(lead: string) => string> {
  const source = read('src/lib/utils.ts');
  const start = source.indexOf('export function leadTeaser');
  const js = ts.transpileModule(source.slice(start), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  return (await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`)).leadTeaser;
}

test('overview cards never end in a bare list of keywords', async () => {
  const leadTeaser = await loadTeaser();
  const leads = ['src/data/services.tsx', 'src/data/branchen.tsx'].flatMap((file) =>
    [...read(file).matchAll(/heroLead:\s*'((?:[^'\\]|\\.)*)'/g)].map((match) => match[1]),
  );
  assert.equal(leads.length, 15);
  for (const lead of leads) {
    const teaser = leadTeaser(lead);
    assert.ok(teaser.length >= 60, `zu kurz: ${teaser}`);
    assert.match(teaser, /[.!?]$/);
  }
  assert.equal(
    leadTeaser('Schichtpläne, Taktzeiten: Wir planen die Reinigung so, dass Ihre Anlagen weiterlaufen. Dafür setzen wir feste Teams ein.'),
    'Schichtpläne, Taktzeiten: Wir planen die Reinigung so, dass Ihre Anlagen weiterlaufen.',
  );
});
