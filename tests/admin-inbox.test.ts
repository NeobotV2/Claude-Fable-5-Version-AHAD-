import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { adminLink } from '../api/_lib/admin-link.ts';
import { readView, viewHash } from '../src/pages/admin/address.ts';
import { matches, newestFirst } from '../src/pages/admin/listing.ts';
import { formatWhen, mailMissing, toRecord, type AdminRecord } from '../src/pages/admin/records.ts';

/** So liefert Firestore einen Zeitpunkt. */
const at = (iso: string) => ({ toMillis: () => Date.parse(iso) });
const offer = (id: string, data: Record<string, unknown> = {}): AdminRecord =>
  toRecord('offers', id, { companyName: 'Muster GmbH', status: 'new', emailSent: true, createdAt: at('2026-12-30T08:55:00Z'), ...data });

test('the address brings back the same view, and only what differs from the start view is in it', () => {
  assert.equal(viewHash({ area: null, all: false, open: null }), '');
  for (const view of [
    { area: 'jobs', all: true, open: { area: 'offers', id: 'Ab_c-1' } },
    { area: null, all: false, open: { area: 'contacts', id: 'x' } },
    { area: 'contacts', all: false, open: null },
  ] as const) {
    assert.deepEqual(readView(viewHash(view)), view);
  }
  // Fremdes oder Kaputtes öffnet die Grundansicht.
  for (const hash of ['', '#', '#main-content', '#art=unbekannt&eintrag=besichtigungen', '#eintrag=besichtigungen.a/b', '#eintrag=__proto__.x']) {
    assert.deepEqual(readView(hash), { area: null, all: false, open: null }, hash);
  }
});

test('requests of all kinds are listed newest first, those without a date last', () => {
  const list = newestFirst([
    offer('alt', { createdAt: at('2026-12-01T08:00:00Z') }),
    offer('ohne', { createdAt: null }),
    toRecord('jobs', 'neu', { name: 'Amira Beispiel', createdAt: at('2026-12-30T10:00:00Z') }),
    offer('mitte'),
  ]);
  assert.deepEqual(list.map((record) => record.id), ['neu', 'mitte', 'alt', 'ohne']);
});

test('a phone number is found however it is written', () => {
  const record = offer('a', { phone: '+49 (0)7721 / 000-0012' });
  for (const search of ['07721 0000012', '+4977210000012', '0049 7721 0000012', '7721 0000', '0000012', '+49 (0)7721 – 000 00 12', 'Tel.: 07721/0000012', '٠٧٧٢١ ٠٠٠٠٠١٢']) assert.ok(matches(record, search), search);
  // Und umgekehrt: im Formular schlicht, in der Suche mit allem Drum und Dran.
  assert.ok(matches(offer('b', { phone: '077210000012' }), '+49 (0) 7721 000-0012'));
  assert.ok(matches(offer('b', { phone: '+49 172 1234567' }), '+49 0172 1234567'));
  assert.ok(matches(offer('b', { phone: '+41 79 123 45 67' }), '0041 (0)79 1234567'));
  for (const search of ['07721 99', '0170 1234567']) assert.equal(matches(record, search), false, search);
});

test('search covers everything a request shows, needs all words and ignores accents', () => {
  const record = offer('a', { contactPerson: 'Jörg Müßig', location: '78532 Tuttlingen', serviceDetails: { glassAccess: 'Innenhof, Hubsteiger' } });
  for (const search of ['', 'muster', 'jorg muster', 'Joerg', 'müssig', 'muessig', 'hubsteiger tuttlingen', '78532']) assert.ok(matches(record, search), search);
  // Auch, was die Zeile außer den Angaben zeigt: Welche Angebote sind noch draußen?
  assert.ok(matches(offer('b', { status: 'offered' }), 'Angebot erstellt'));
  assert.ok(matches(offer('b'), 'besichtigung neu'));
  assert.equal(matches(offer('b', { status: 'closed' }), 'neu'), false);
  const applicant = toRecord('jobs', 'x', { name: 'Łukasz İlhan Yıldız' });
  for (const search of ['lukasz', 'yildiz', 'Łukasz', 'ILHAN', 'ilhan yıldız']) assert.ok(matches(applicant, search), search);
  for (const search of ['muster konstanz', '78462']) assert.equal(matches(record, search), false, search);
});

test('the list says when a request came in, as short as possible but never ambiguous', () => {
  const when = (iso: string) => formatWhen(Date.parse(iso), Date.parse('2026-12-30T12:00:00'));
  assert.equal(when('2026-12-30T08:05:00'), '08:05');
  assert.equal(when('2026-12-29T23:59:00'), 'Gestern');
  assert.match(when('2026-01-02T10:00:00'), /^2\. Jan/);
  assert.equal(when('2025-12-30T10:00:00'), '30.12.2025');
});

test('incomplete records stay readable, and nothing empty is shown', () => {
  const bare = toRecord('contacts', 'x', {});
  assert.deepEqual([bare.title, bare.status, bare.createdAt, bare.facts], ['', 'new', null, []]);
  const person = toRecord('contacts', 'x', { contactPerson: 'Tom Testmann', serviceType: 'Noch offen', message: 'Bitte um\n\nRückruf.' });
  assert.deepEqual([person.title, person.person, person.preview, person.facts], ['Tom Testmann', '', 'Bitte um Rückruf.', []]);
  const previews = [
    ['Guten Tag,\n\nwir suchen einen Winterdienst.', 'Wir suchen einen Winterdienst.'],
    ['Sehr geehrte Damen und Herren, bitte um Rückruf', 'Bitte um Rückruf'],
    ['Hallo', 'Hallo'],
    ['Guten Tag wir suchen eine Firma für unsere Praxis. Bitte rufen Sie an.', 'Guten Tag wir suchen'],
    ['Hallo ich brauche ein Angebot für 12 Treppenhäuser, Rottweil', 'Hallo ich brauche'],
    ['Liebes Team im Büro ohne Komma dahinter und dann noch viel mehr Text als eine Anrede lang ist', 'Liebes Team im Büro ohne Komma'],
  ];
  for (const [message, preview] of previews) assert.ok(toRecord('contacts', 'x', { message }).preview.startsWith(preview), message);
  // „Sonstiges“ allein sagt nicht, dass es eilt. Ohne Text bleibt die gewählte Leistung.
  assert.equal(toRecord('contacts', 'x', { serviceType: 'Sonstiges', message: 'Guten Morgen, im Treppenhaus wurde nicht geputzt.' }).preview, 'Im Treppenhaus wurde nicht geputzt.');
  assert.equal(toRecord('contacts', 'x', { serviceType: 'Winterdienst' }).preview, 'Winterdienst');
  const applicant = toRecord('jobs', 'x', { name: 'Amira', mobility: 'Nur in', location: 'Rottweil', language: 'ar', whatsappOptIn: false });
  assert.ok(applicant.facts.some(({ text }) => text === 'nur in der Nähe von Rottweil'));
  assert.ok(applicant.facts.some(({ label, text }) => label === 'WhatsApp' && text === 'nicht erlaubt'));
});

test('a request whose notification never went out is marked, one that is just being sent is not', () => {
  const now = Date.parse('2026-12-30T09:00:00Z');
  assert.equal(mailMissing(offer('a'), now), false);
  assert.equal(mailMissing(offer('a', { emailSent: false, notificationStatus: 'failed' }), now), true);
  assert.equal(mailMissing(offer('a', { emailSent: false, notificationStatus: 'pending' }), now), false);
  assert.equal(mailMissing(offer('a', { emailSent: false, notificationStatus: 'failed', status: 'contacted' }), now), false);
  assert.equal(mailMissing(offer('a', { emailSent: false, notificationStatus: 'pending', createdAt: at('2026-12-30T08:50:00Z') }), now), true);
});

test('the link in the notification e-mail opens exactly that request', () => {
  const { canonicalOrigin } = JSON.parse(readFileSync(new URL('../src/site-config.json', import.meta.url), 'utf8'));
  for (const [type, area] of [['offer_lead', 'offers'], ['contact', 'contacts'], ['job_application', 'jobs']] as const) {
    const url = new URL(adminLink(type, 'Ab-c_9'));
    assert.equal(url.origin + url.pathname, `${canonicalOrigin}/admin`);
    assert.deepEqual(readView(url.hash).open, { area, id: 'Ab-c_9' });
  }
});
