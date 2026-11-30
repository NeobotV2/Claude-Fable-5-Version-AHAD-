import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const site = read('src/lib/site.ts');
const pick = (pattern: RegExp) => {
  const value = site.match(pattern)?.[1];
  assert.ok(value, `Wert nicht gefunden: ${pattern}`);
  return value;
};

// KI-Systeme und Suchmaschinen zitieren eine Firma nur sicher, wenn ihre
// Angaben überall gleich lauten. Deshalb: ein Wert, an allen Stellen derselbe.
const facts = {
  legalName: pick(/legalName: '([^']+)'/),
  manager: pick(/management: \{ name: '([^']+)'/),
  registerNumber: pick(/register: \{[^}]*number: '([^']+)'/),
  vatId: pick(/vatId: '([^']+)'/),
  foundingYear: pick(/foundingYear: (\d{4})/),
  employees: pick(/export const EMPLOYEE_COUNT = (\d+);/),
};

test('company facts are identical in the legal notice, llms.txt and the central data', () => {
  const impressum = read('src/pages/rechtliches/Impressum.tsx');
  const llms = read('public/llms.txt');

  for (const text of [impressum, llms]) {
    assert.ok(text.includes(facts.legalName));
    assert.ok(text.includes(facts.manager));
    assert.ok(text.includes(facts.registerNumber));
    assert.ok(text.includes(facts.vatId));
  }
  assert.ok(llms.includes(`Gegründet: ${facts.foundingYear}`));
  assert.ok(llms.includes(`Mitarbeitende: rund ${facts.employees}`));
});

test('staff count and founding year are written in one place only', () => {
  // Strukturierte Daten und Kennzahlen greifen auf die zentralen Werte zu.
  assert.match(site, /numberOfEmployees: \{ '@type': 'QuantitativeValue', value: EMPLOYEE_COUNT \}/);
  assert.match(site, /foundingDate: String\(SITE\.foundingYear\)/);
  assert.match(site, /value: EMPLOYEE_COUNT, suffix: '', label: 'Mitarbeitende'/);

  const company = read('src/pages/Unternehmen.tsx');
  assert.equal(/\b(80|90)\+?\s+Mitarbeit/.test(company), false, 'Mitarbeiterzahl nicht fest in die Seite schreiben');
  assert.ok(company.includes('EMPLOYEE_COUNT'));
});

test('the organisation entry names the managing director exactly as the legal notice does', () => {
  assert.match(site, /employee: \{\s*'@type': 'Person',\s*name: SITE\.management\.name,\s*jobTitle: SITE\.management\.role/);
  assert.ok(read('src/pages/rechtliches/Impressum.tsx').includes(`Geschäftsführerin: ${facts.manager}`));
});
