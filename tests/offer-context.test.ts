import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  entryContext,
  NO_PRESET,
  OBJECT_TYPE_BY_INDUSTRY,
  OFFER_SERVICE_BY_SLUG,
  openingMessage,
  REGION_BY_SLUG,
  resolvePreset,
} from '../src/lib/offer-context.ts';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const NOWHERE = { entryService: '', entryIndustry: '', entryRegion: '' };
const glass = { service: 'Glas- & Fassadenreinigung', objectType: '' };

test('a page the visitor comes from replaces an older, never confirmed preselection', () => {
  // Formular über Unterhaltsreinigung geöffnet, wieder verlassen, dann über Glasreinigung geöffnet.
  const first = resolvePreset(null, { service: 'Unterhaltsreinigung', objectType: '' });
  assert.deepEqual(first.services, ['Unterhaltsreinigung']);
  const second = resolvePreset(first, glass);
  assert.deepEqual(second.services, ['Glas- & Fassadenreinigung']);
});

test('services the visitor chose or confirmed are kept next to the new page', () => {
  const chosen = resolvePreset(
    {
      objectType: 'Büro & Verwaltung',
      services: ['Unterhaltsreinigung', 'Baureinigung'],
      step: 2,
      applied: { ...NO_PRESET, service: 'Unterhaltsreinigung' },
    },
    glass,
  );
  assert.deepEqual(chosen.services, ['Baureinigung', 'Glas- & Fassadenreinigung']);

  const confirmed = resolvePreset(
    {
      objectType: 'Büro & Verwaltung',
      services: ['Unterhaltsreinigung'],
      step: 3,
      applied: { service: 'Unterhaltsreinigung', objectType: '', servicesConfirmed: true },
    },
    glass,
  );
  assert.deepEqual(confirmed.services, ['Unterhaltsreinigung', 'Glas- & Fassadenreinigung']);
  assert.equal(confirmed.step, 2, 'die geänderte Auswahl muss sichtbar sein');
});

test('reloading or returning without a new page keeps the draft untouched', () => {
  const draft = {
    objectType: 'Büro & Verwaltung',
    services: ['Baureinigung'],
    step: 3,
    applied: { service: 'Unterhaltsreinigung', objectType: '', servicesConfirmed: true },
  };
  assert.deepEqual(resolvePreset(draft, { service: 'Unterhaltsreinigung', objectType: '' }), draft);
  assert.deepEqual(resolvePreset(draft, { service: '', objectType: '' }), draft);
});

test('an industry page answers step 1, a location page only suggests the region', () => {
  const context = entryContext('?objekt=medizintechnik&ort=stuttgart', NOWHERE);
  assert.equal(context.region, 'Raum Stuttgart');
  const preset = resolvePreset(null, context);
  assert.equal(preset.objectType, 'Medizintechnik & sensible Bereiche');
  assert.equal(preset.step, 2);
  assert.equal(resolvePreset(null, { service: 'Baureinigung', objectType: '' }).step, 1);
});

test('the address wins over the last visited page and unknown values are ignored', () => {
  const context = entryContext('?service=baureinigung', { ...NOWHERE, entryService: 'glas-fassadenreinigung' });
  assert.equal(context.service, 'Baureinigung');
  assert.deepEqual(entryContext('?service=constructor&objekt=x&ort=__proto__', NOWHERE), { service: '', objectType: '', region: '' });
});

test('every service, industry and location page maps to a value the server accepts', () => {
  const { pages } = JSON.parse(read('src/route-manifest.json')) as { pages: { path: string }[] };
  const slugs = (prefix: string) => pages.filter((page) => page.path.startsWith(prefix)).map((page) => page.path.slice(prefix.length));
  const server = read('api/_lib/lead-validation.ts');
  const allowed = (name: string) => server.match(new RegExp(`const ${name} = \\[([^\\]]+)\\]`))?.[1] ?? '';

  for (const slug of slugs('/leistungen/')) assert.ok(allowed('OFFER_SERVICES').includes(`'${OFFER_SERVICE_BY_SLUG[slug]}'`), slug);
  for (const slug of slugs('/branchen/')) assert.ok(allowed('OBJECT_TYPES').includes(`'${OBJECT_TYPE_BY_INDUSTRY[slug]}'`), slug);
  for (const slug of slugs('/standorte/')) assert.ok(REGION_BY_SLUG[slug], slug);
});

test('a button with its own topic opens the contact form with that topic, but never over a written message', () => {
  const opened = openingMessage('?anliegen=referenzgespraech');
  assert.match(opened, /mit einem Ihrer Kunden sprechen/);
  assert.equal(openingMessage('?anliegen=referenzgespraech', 'Wir haben 2.000 m².'), 'Wir haben 2.000 m².');
  // Unverändert liegen gelassen: Beim nächsten normalen Aufruf ist das Feld wieder leer.
  assert.equal(openingMessage('', opened), '');
  assert.equal(openingMessage('?anliegen=toString'), '');
  for (const page of ['src/pages/Referenzen.tsx', 'src/pages/Guentzel.tsx', 'src/pages/Fachwissen.tsx']) {
    const topic = read(page).match(/\/kontakt(\?anliegen=[a-z]+)/)?.[1] ?? '';
    assert.notEqual(openingMessage(topic), '', page);
  }
});
