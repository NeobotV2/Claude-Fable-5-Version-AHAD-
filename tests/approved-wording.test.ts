import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('../', import.meta.url).pathname;
const read = (path: string) => readFileSync(join(root, path), 'utf8').replace(/\u00a0/g, ' ');
const files = (dir: string): string[] =>
  readdirSync(join(root, dir), { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(`${dir}/${entry.name}`) : /\.tsx?$/.test(entry.name) ? [`${dir}/${entry.name}`] : [],
  );

/** Aussagen, für die kein Beleg vorliegt. Von der Geschäftsführung am 23.12.2026 ersetzt. */
const RETIRED = [
  /validierte[nrs]? (Hygiene|Abläuf)/i,
  /ISO-konform/i,
  /brandschutzkonform/i,
  /den Ihre Versicherung verlangt/i,
  /sicher begehbar, bevor/i,
  /Haftungsnachweis/i,
  /umweltschonend/i,
  /schont die Umwelt/i,
  /100 ?% auditfähig/i,
  /ohne Produktionsstillstand'/i,
  /sicherheitsüberprüft/i,
  /zertifizierte[nr]? Industriekletter/i,
  /Rufbereitschaft für Notfälle/i,
  /Weltmarktführer der Region/i,
];

test('retired claims do not return', () => {
  // Fachartikel erklären die Begriffe und machen keine Zusagen für AHAD.
  for (const file of files('src').filter((path) => !path.includes('/fachwissen/'))) {
    const text = read(file);
    for (const claim of RETIRED) assert.doesNotMatch(text, claim, `${file}: ${claim}`);
  }
});

test('the quote of the sales contact is word for word the published one', () => {
  const quote = read('src/lib/site.ts').match(/SALES_CONTACT = \{[\s\S]*?quote: '([^']+)'/)?.[1];
  assert.ok(quote);
  const article = read('src/pages/aktuelles/GuentzelUebernahme.tsx').replace(/\s+/g, ' ');
  assert.ok(article.includes(`„${quote}`), quote);
});

test('the application thank-you text names the phone number in all languages', () => {
  const source = read('src/constants/funnelTranslations.ts');
  const texts = [...source.matchAll(/successText: "([^"]+)"/g)].map((match) => match[1]);
  assert.equal(texts.length, 11);
  for (const text of texts) assert.equal(text.split('{phone}').length, 2, text);
  assert.equal([...source.matchAll(/successWrongNumber: "[^"]+"/g)].length, 11);
});

test('form and server offer the same list of extra wishes', () => {
  const list = (path: string) => {
    const body = read(path).match(/const REQUIREMENTS = \[([\s\S]*?)\]/)?.[1] ?? '';
    return [...body.matchAll(/^\s*'([^']+)'/gm)].map((match) => match[1]);
  };
  const server = list('api/_lib/lead-validation.ts');
  for (const wish of list('src/pages/AngebotsFunnel.tsx')) assert.ok(server.includes(wish), wish);
});
