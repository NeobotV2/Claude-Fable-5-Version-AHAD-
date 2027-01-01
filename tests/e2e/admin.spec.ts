/// <reference lib="dom" />

import { readFile } from 'node:fs/promises';
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

/**
 * Der interne Bereich (/admin). Läuft gegen eine zweite Fassung der Website, in der nur
 * Firebase durch tests/admin/firebase-double.ts ersetzt ist (siehe playwright.config.ts).
 */
test.use({ locale: 'de-DE', timezoneId: 'Europe/Berlin' });

type Data = Record<string, unknown>;
const at = (time: string) => ({ $time: time });
const offer = (data: Data = {}): Data => ({
  companyName: 'Muster Präzisionstechnik GmbH', contactPerson: 'Sabine Beispiel', email: 'einkauf@muster.example', phone: '+49 7721 000001',
  location: '78052 Villingen-Schwenningen', objectType: 'Industrie & Produktion', services: ['Unterhaltsreinigung'], areaSize: 'Über 2.000 m²',
  frequency: 'Täglich', anforderungen: [], serviceDetails: {}, preferredTime: '', status: 'new', emailSent: true, createdAt: at('2026-12-30T08:55:00+01:00'), ...data,
});
const message = (data: Data = {}): Data => ({
  contactPerson: 'Lena Beispiel', company: 'Hausverwaltung Muster', email: 'l.beispiel@hv.example', phone: '', serviceType: 'Noch offen',
  message: 'Guten Tag,\n\nwir suchen einen Winterdienst.', status: 'contacted', emailSent: true, createdAt: at('2026-12-29T07:48:00+01:00'), ...data,
});
const job = (data: Data = {}): Data => ({
  name: 'Amira Beispiel', phone: '+49 170 0000001', jobType: 'Teilzeit', department: 'Unterhaltsreinigung', experience: 'Ja', startDate: 'Sofort',
  mobility: 'Ich nutze Bus & Bahn', location: 'Rottweil', jobId: '', language: 'ar', whatsappOptIn: true, status: 'rejected', emailSent: true,
  createdAt: at('2026-12-22T09:12:00+01:00'), expiresAt: at('2027-06-16T09:12:00+01:00'), ...data,
});
const three = { offer_leads: { o1: offer() }, leads: { c1: message() }, job_applications: { j1: job() } };

async function openInbox(page: Page, { path = '/admin', ...setup }: { path?: string; data?: Record<string, Record<string, Data>>; [key: string]: unknown } = {}) {
  await page.clock.setFixedTime(new Date('2026-12-30T10:20:00+01:00'));
  await page.addInitScript((value) => {
    (window as unknown as { __admin: unknown }).__admin = value;
  }, { data: three, ...setup });
  await page.goto(path);
}
const writes = (page: Page) => page.evaluate(() => (window as unknown as { __admin: { writes: { type: string; path: string; data?: Data }[] } }).__admin.writes);
/** Ab jetzt antwortet der Ersatz für Firebase anders. */
const setUp = (page: Page, next: object) => page.evaluate((value) => Object.assign((window as unknown as { __admin: object }).__admin, value), next);
/** Eine Änderung in der Datenbank, die nicht von dieser Seite kommt. */
const change = (page: Page, collection: string, id: string, data: Data | null) =>
  page.evaluate(([name, key, value]) => (window as unknown as { __change: (...args: unknown[]) => void }).__change(name, key, value), [collection, id, data] as const);

/** Meldungen mit Text; leere Bereiche dafür stehen immer in der Seite. */
const alerts = (page: Page) => page.getByRole('alert').filter({ hasText: /\S/ });
const focused = (page: Page) => page.evaluate(() => document.activeElement?.textContent ?? '');
const list = (page: Page) => page.getByRole('region', { name: 'Liste der Anfragen' });
const detail = (page: Page) => page.getByRole('region', { name: 'Ausgewählte Anfrage' });

test('the newest request opens next to the list and stays open when another one arrives', async ({ page }) => {
  await openInbox(page);
  await expect(detail(page).getByRole('heading', { name: 'Muster Präzisionstechnik GmbH' })).toBeVisible();
  await expect(detail(page).getByRole('link', { name: '+49 7721 000001 anrufen' })).toHaveAttribute('href', 'tel:+497721000001');
  // Ein Lesezeichen soll morgen den dann neuesten öffnen, und der Fokus gehört noch niemandem.
  await expect(page).toHaveURL(/\/admin$/);
  expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true);

  await change(page, 'leads', 'c2', message({ company: 'Hotel Vorlage', status: 'new', createdAt: at('2026-12-30T10:19:00+01:00') }));
  await expect(list(page).getByRole('link').filter({ hasText: 'Hotel Vorlage' })).toBeVisible();
  await expect(detail(page).getByRole('heading', { name: 'Muster Präzisionstechnik GmbH' })).toBeVisible();
});

test('filter and open request survive a reload', async ({ page }) => {
  await openInbox(page);
  await expect(list(page).getByText('Amira Beispiel')).toHaveCount(0);
  await list(page).getByRole('link', { name: 'Alle 3' }).click();
  await list(page).getByRole('link', { name: /Amira Beispiel/ }).click();
  await expect(detail(page).getByRole('heading', { name: 'Amira Beispiel' })).toBeVisible();
  await page.reload();
  await expect(detail(page).getByRole('heading', { name: 'Amira Beispiel' })).toBeVisible();
  await expect(list(page).getByRole('link', { name: 'Alle 3' })).toHaveAttribute('aria-current', 'true');
});

test('a status is saved with one click, and a closed request stays open on the right', async ({ page }) => {
  await openInbox(page);
  await detail(page).getByRole('button', { name: 'Abgeschlossen' }).click();
  // Mit dem Abschluss beginnt die Frist von 90 Tagen.
  await expect(detail(page).getByText('Gespeichert. Löschdatum: 30.03.2027')).toBeVisible();
  await expect(detail(page).getByRole('button', { name: 'Abgeschlossen' })).toHaveAttribute('aria-pressed', 'true');
  await expect(detail(page).getByRole('heading', { name: 'Muster Präzisionstechnik GmbH' })).toBeVisible();
  await expect(list(page).getByRole('link', { name: 'Offen 1' })).toBeVisible();

  const [write] = await writes(page);
  expect(write.path).toBe('offer_leads/o1');
  // Mehr erlaubt validManagedUpdate in firestore.rules nicht.
  expect(Object.keys(write.data!).sort()).toEqual(['expiresAt', 'status', 'updatedAt']);
  expect(write.data!.status).toBe('closed');
});

test('the retention period starts again with every change, but not with a click on the same status', async ({ page }) => {
  await openInbox(page, { data: { job_applications: { j1: job({ status: 'new' }) } } });
  for (const name of ['Kontaktiert', 'Abgelehnt', 'Abgelehnt']) await detail(page).getByRole('button', { name }).click();
  const days = (await writes(page)).map(({ data }) => (Date.parse((data!.expiresAt as { $time: string }).$time) - Date.parse('2026-12-30T10:20:00+01:00')) / 86_400_000);
  expect(days).toEqual([365, 180]);
});

test('a rejected change says so and shows the old status again', async ({ page }) => {
  await openInbox(page, { rejectWrites: true });
  await detail(page).getByRole('button', { name: 'Kontaktiert' }).click();
  await expect(alerts(page)).toHaveText('Nicht gespeichert. Bitte noch einmal wählen.');
  await expect(detail(page).getByRole('button', { name: 'Neu' })).toHaveAttribute('aria-pressed', 'true');
});

test('whoever has moved on still learns that a change did not arrive', async ({ page }) => {
  await openInbox(page, { rejectWrites: true, writeDelay: 400 });
  await detail(page).getByRole('button', { name: 'Abgeschlossen' }).click();
  // Bis der Server geantwortet hat, bleibt die Zeile unter „Offen“ stehen.
  const row = list(page).getByRole('link', { name: /Muster Präzisionstechnik GmbH/ });
  await expect(row).toContainText('Abgeschlossen · wird gespeichert …');
  await list(page).getByRole('link', { name: /Hausverwaltung Muster/ }).click();
  await expect(alerts(page)).toHaveText(/^Muster Präzisionstechnik GmbH: Status nicht gespeichert\.\s*Öffnen$/);
  await expect(row).toContainText('Neu');
  await alerts(page).getByRole('link', { name: 'Öffnen' }).click();
  await expect(detail(page).getByRole('heading', { name: 'Muster Präzisionstechnik GmbH' })).toBeFocused();
  await expect(alerts(page)).toHaveText('Nicht gespeichert. Bitte noch einmal wählen.');
  // Gelesen ist gelesen: Sie kommt nicht wieder.
  await list(page).getByRole('link', { name: /Hausverwaltung Muster/ }).click();
  await expect(alerts(page)).toHaveCount(0);
});

test('a change that waits for the connection says so, and closing the page asks first', async ({ page, context }) => {
  await openInbox(page, { writeDelay: 60_000 });
  await detail(page).getByRole('button', { name: 'Kontaktiert' }).click();
  await expect(detail(page).getByText('Wird gespeichert …')).toBeVisible();
  // Auch wer schon weiterliest, sieht es: an der Zeile und beim Zurückkommen.
  const row = list(page).getByRole('link', { name: /Muster Präzisionstechnik GmbH/ });
  await list(page).getByRole('link', { name: /Hausverwaltung Muster/ }).click();
  await expect(row).toContainText('Kontaktiert · wird gespeichert …');
  await page.clock.fastForward(9000);
  await expect(row).toContainText('Kontaktiert · noch nicht gespeichert');
  await row.click();
  await expect(detail(page).getByText('Noch nicht gespeichert. Seite offen lassen.')).toBeVisible();

  // Meldet schon der Browser, dass die Verbindung fehlt, steht es sofort da.
  await context.setOffline(true);
  await expect(page.getByText('Keine Internetverbindung')).toBeVisible();
  await detail(page).getByRole('button', { name: 'Besichtigt' }).click();
  await expect(detail(page).getByText('Noch nicht gespeichert. Seite offen lassen.')).toBeVisible();
  await context.setOffline(false);
  await expect(page.getByText('Keine Internetverbindung')).toHaveCount(0);

  const [question] = await Promise.all([page.waitForEvent('dialog'), page.close({ runBeforeUnload: true })]);
  expect(question.type()).toBe('beforeunload');
  await question.accept();
});

test('calling and writing ask nothing, even while a change is still on its way', async ({ page }) => {
  await openInbox(page, { writeDelay: 60_000 });
  await detail(page).getByRole('button', { name: 'Kontaktiert' }).click();
  await expect(detail(page).getByText('Wird gespeichert …')).toBeVisible();
  // Dem Link zu folgen riefe das Betriebssystem. Ob der Browser fragen würde, zeigt sich schon davor.
  await page.evaluate(() => {
    const target = window as unknown as { asks: () => boolean; asked: boolean[] };
    target.asks = () => !window.dispatchEvent(new Event('beforeunload', { cancelable: true }));
    target.asked = [target.asks()];
    document.addEventListener('click', (event) => {
      event.preventDefault();
      target.asked.push(target.asks());
    });
  });
  await detail(page).getByRole('link', { name: '+49 7721 000001 anrufen' }).click();
  await detail(page).getByRole('link', { name: 'E-Mail schreiben' }).click();
  expect(await page.evaluate(() => (window as unknown as { asked: boolean[] }).asked)).toEqual([true, false, false]);
});

test('messages for the whole page move nothing under the mouse', async ({ page, context }) => {
  await openInbox(page, { rejectWrites: true, writeDelay: 300 });
  const places = async () => [(await detail(page).getByRole('group', { name: 'Status' }).boundingBox())!.y, (await list(page).getByRole('listitem').first().boundingBox())!.y];
  await detail(page).getByRole('button', { name: 'Kontaktiert' }).click();
  await list(page).getByRole('link', { name: /Hausverwaltung Muster/ }).click();
  await expect(detail(page).getByRole('heading', { name: 'Hausverwaltung Muster' })).toBeFocused();
  const before = await places();
  await expect(alerts(page)).toHaveCount(1);
  await context.setOffline(true);
  await expect(page.getByText('Keine Internetverbindung')).toBeInViewport({ ratio: 1 });
  expect(await places()).toEqual(before);

  // Am Handy ebenso, solange die Liste zu sehen ist.
  await page.setViewportSize({ width: 390, height: 700 });
  await page.getByRole('button', { name: 'Zurück zur Liste' }).click();
  const top = async () => (await list(page).getByRole('listitem').first().boundingBox())!.y;
  await expect(page.getByText('Keine Internetverbindung')).toBeInViewport({ ratio: 1 });
  const without = await top();
  await context.setOffline(false);
  await expect(page.getByText('Keine Internetverbindung')).toHaveCount(0);
  expect(await top()).toBe(without);
});

test('on a laptop, Back leads to the request before, even if it had opened by itself and was closed by mistake', async ({ page }) => {
  await openInbox(page);
  await detail(page).getByRole('button', { name: 'Abgeschlossen' }).click();
  await expect(list(page).getByText('Muster Präzisionstechnik GmbH')).toHaveCount(0);
  const next = list(page).getByRole('link', { name: /Hausverwaltung Muster/ });
  await next.click();
  await expect(detail(page).getByRole('heading', { name: 'Hausverwaltung Muster' })).toBeFocused();
  // Derselbe noch einmal ist kein neuer Schritt. Kurz warten: Ein Doppelklick zählt ohnehin nicht.
  await page.waitForTimeout(600);
  await next.click();
  await page.goBack();
  await expect(detail(page).getByRole('heading', { name: 'Muster Präzisionstechnik GmbH' })).toBeVisible();
  await detail(page).getByRole('button', { name: 'Neu' }).click();
  await expect(list(page).getByRole('link', { name: /Muster Präzisionstechnik GmbH/ })).toBeVisible();
});

test('in a window that has become narrow, the way back leads to the list, not to the request before', async ({ page }) => {
  await openInbox(page);
  const row = list(page).getByRole('link', { name: /Hausverwaltung Muster/ });
  await row.click();
  await expect(detail(page).getByRole('heading', { name: 'Hausverwaltung Muster' })).toBeFocused();
  await page.setViewportSize({ width: 800, height: 720 });
  await page.getByRole('button', { name: 'Zurück zur Liste' }).click();
  await expect(row).toBeFocused();
});

test('after Back over a filter change, the open request belongs to the list again', async ({ page }) => {
  await openInbox(page, { data: { leads: { c1: message() }, job_applications: { j1: job({ status: 'new' }), j2: job({ name: 'Piotr Muster', status: 'new', createdAt: at('2026-12-21T09:12:00+01:00') }) } } });
  await page.getByLabel('Art').selectOption('Bewerbungen');
  await list(page).getByRole('link', { name: /Piotr Muster/ }).click();
  await expect(detail(page).getByRole('heading', { name: 'Piotr Muster' })).toBeFocused();
  await page.getByLabel('Art').selectOption('Nachrichten');
  await expect(detail(page).getByRole('heading', { name: 'Hausverwaltung Muster' })).toBeVisible();
  await page.goBack();
  await expect(detail(page).getByRole('heading', { name: 'Amira Beispiel' })).toBeVisible();
  await expect(list(page).getByRole('link', { name: /Amira Beispiel/ })).toHaveAttribute('aria-current', 'true');
});

test('deleting asks first, is logged and opens the next request', async ({ page }) => {
  await openInbox(page, { writeDelay: 300 });
  page.once('dialog', (dialog) => dialog.dismiss());
  await detail(page).getByRole('button', { name: 'Anfrage löschen' }).click();
  expect(await writes(page)).toEqual([]);

  page.once('dialog', (dialog) => {
    expect(dialog.message()).toContain('Muster Präzisionstechnik GmbH');
    void dialog.accept();
  });
  await detail(page).getByRole('button', { name: 'Anfrage löschen' }).click();
  // Aus der Liste ist sie sofort. Rechts bleibt sie, bis feststeht, dass es geklappt hat.
  await expect(list(page).getByText('Muster Präzisionstechnik GmbH')).toHaveCount(0);
  await expect(detail(page).getByText('Wird gelöscht …')).toBeVisible();
  await expect(detail(page).getByRole('button', { name: 'Anfrage löschen' })).toBeFocused();
  // Ein Status legte den Datensatz halb wieder an.
  await detail(page).getByRole('button', { name: 'Kontaktiert' }).dispatchEvent('click');
  await expect(detail(page).getByRole('heading', { name: 'Hausverwaltung Muster' })).toBeFocused();
  await expect(list(page).getByText('Muster Präzisionstechnik GmbH')).toHaveCount(0);
  const [removed, log, ...more] = await writes(page);
  expect(more).toEqual([]);
  expect(removed).toMatchObject({ type: 'delete', path: 'offer_leads/o1' });
  expect(log.path).toMatch(/^admin_audit_logs\//);
  expect(log.data).toMatchObject({ action: 'delete', collection: 'offer_leads', recordId: 'o1', actorUid: 'test', actorEmail: 'verwaltung@example.com' });
});

test('a failed deletion keeps the request and says so', async ({ page }) => {
  await openInbox(page, { rejectWrites: true });
  page.once('dialog', (dialog) => dialog.accept());
  await page.setViewportSize({ width: 1280, height: 600 });
  const button = detail(page).getByRole('button', { name: 'Anfrage löschen' });
  // Nur gerade bis zum Knopf geblättert: Die Meldung ist trotzdem zu sehen.
  await button.evaluate((element) => element.scrollIntoView({ block: 'end', behavior: 'instant' }));
  await button.click();
  await expect(alerts(page)).toHaveText('Nicht gelöscht. Bitte noch einmal versuchen.');
  await expect(alerts(page)).toBeInViewport({ ratio: 1 });
  await expect(detail(page).getByRole('button', { name: 'Anfrage löschen' })).toBeFocused();
  await expect(list(page).getByRole('link', { name: /Muster Präzisionstechnik GmbH/ })).toBeVisible();
});

test('a deletion right after a status change is not mixed up with it', async ({ page }) => {
  await openInbox(page, { writeDelay: 300 });
  page.on('dialog', (dialog) => void dialog.accept());
  await detail(page).getByRole('button', { name: 'Kontaktiert' }).click();
  await setUp(page, { writeDelay: 1200 });
  await detail(page).getByRole('button', { name: 'Anfrage löschen' }).click();
  // Die Antwort auf den Status kommt, während das Löschen noch läuft.
  await page.waitForTimeout(600);
  await expect(detail(page).getByText('Wird gelöscht …')).toBeVisible();
  await expect(detail(page).getByRole('heading', { name: 'Hausverwaltung Muster' })).toBeFocused();
});

test('whoever opens another request during a deletion stays there', async ({ page }) => {
  await openInbox(page, { path: '/admin#status=alle', writeDelay: 500 });
  page.on('dialog', (dialog) => void dialog.accept());
  await detail(page).getByRole('button', { name: 'Anfrage löschen' }).click();
  await list(page).getByRole('link', { name: /Amira Beispiel/ }).click();
  await page.waitForTimeout(800);
  await expect(detail(page).getByRole('heading', { name: 'Amira Beispiel' })).toBeVisible();
});

test('closing and then deleting goes on with the request that came next', async ({ page }) => {
  const some = Object.fromEntries(['A', 'B', 'C', 'D'].map((name, i) => [`c${i}`, message({ company: `Firma ${name}`, status: 'new', createdAt: at(`2026-12-29T1${8 - i}:00:00+01:00`) })]));
  await openInbox(page, { data: { leads: some } });
  page.on('dialog', (dialog) => void dialog.accept());
  await list(page).getByRole('link', { name: /Firma C/ }).click();
  await detail(page).getByRole('button', { name: 'Abgeschlossen' }).click();
  await expect(list(page).getByText('Firma C')).toHaveCount(0);
  await detail(page).getByRole('button', { name: 'Nachricht löschen' }).click();
  await expect(detail(page).getByRole('heading', { name: 'Firma D' })).toBeVisible();
});

test('whenever the list has something, something is open next to it', async ({ page }) => {
  // Gesucht, bevor die Anfragen da waren.
  await openInbox(page, { readDelay: 600 });
  await page.getByLabel('Suchen').fill('hausverwaltung');
  await expect(detail(page).getByRole('heading', { name: 'Hausverwaltung Muster' })).toBeVisible();
  // Nichts gefunden, dann kommt etwas Passendes herein.
  await page.getByLabel('Suchen').fill('hotel');
  await expect(detail(page)).toBeEmpty();
  await change(page, 'leads', 'c2', message({ company: 'Hotel Vorlage', status: 'new', createdAt: at('2026-12-30T10:19:00+01:00') }));
  await expect(detail(page).getByRole('heading', { name: 'Hotel Vorlage' })).toBeVisible();
});

test('search finds a caller by number, and the right side never shows somebody else', async ({ page }) => {
  await openInbox(page);
  await list(page).getByRole('link', { name: /Hausverwaltung Muster/ }).click();
  await expect(detail(page).getByRole('heading', { name: 'Hausverwaltung Muster' })).toBeFocused();
  const field = page.getByLabel('Suchen');
  await field.pressSequentially('07721 0000 01');
  await expect(list(page).getByRole('listitem')).toHaveCount(1);
  await expect(detail(page).getByRole('heading', { name: 'Muster Präzisionstechnik GmbH' })).toBeVisible();
  await expect(field).toBeFocused();
  await expect(field).toHaveValue('07721 0000 01');

  // Treffer unter den abgeschlossenen und in anderen Arten gehen nicht unter.
  await field.fill('0170 000');
  await expect(list(page).getByText('Hier nichts gefunden.')).toBeVisible();
  await expect(detail(page)).toBeEmpty();
  await list(page).getByRole('button', { name: '1 Treffer in allen Anfragen zeigen' }).click();
  await expect(list(page).getByRole('link', { name: /Amira Beispiel/ })).toHaveAttribute('aria-current', 'true');
  await expect(list(page).getByRole('link', { name: /Amira Beispiel/ })).toBeFocused();
  await expect(detail(page).getByRole('heading', { name: 'Amira Beispiel' })).toBeVisible();

  // Nach dem Anruf ist alles wieder, wie es war: Filter, Liste und offene Anfrage.
  await field.fill('');
  await expect(list(page).getByRole('link', { name: 'Offen 2' })).toHaveAttribute('aria-current', 'true');
  await expect(list(page).getByText('Amira Beispiel')).toHaveCount(0);
  await expect(detail(page).getByRole('heading', { name: 'Hausverwaltung Muster' })).toBeVisible();
});

test('the number of new ones leads to the next one, wherever it stands', async ({ page }) => {
  const done = Object.fromEntries(Array.from({ length: 30 }, (_, i) => [`c${i}`, message({ company: `Firma ${i}`, createdAt: at(new Date(Date.UTC(2026, 11, 29) - i * 3_600_000).toISOString()) })]));
  await openInbox(page, { path: '/admin#art=nachrichten', data: { leads: done, job_applications: { alt: job({ name: 'Vergessene Person', status: 'new', createdAt: at('2026-11-24T09:00:00+01:00') }) } } });
  await page.getByRole('link', { name: '1 neu' }).click();
  await expect(detail(page).getByRole('heading', { name: 'Vergessene Person' })).toBeFocused();
  await expect(list(page).getByRole('link', { name: /Vergessene Person/ })).toBeInViewport();
  await detail(page).getByRole('button', { name: 'Geprüft' }).click();
  await expect(page.getByRole('link', { name: '1 neu' })).toHaveCount(0);
});

test.describe('clearing the search', () => {
  const [a, b, c] = ['Autohaus', 'Bäckerei', 'Druckerei'].map((company, i) => message({ company, status: 'new', createdAt: at(`2026-12-29T1${2 - i}:00:00+01:00`) }));
  const opened = (page: Page, name: string) => expect(detail(page).getByRole('heading', { name })).toBeVisible();

  test('brings back the request that was open before', async ({ page }) => {
    await openInbox(page, { data: { leads: { a, b, c } } });
    page.on('dialog', (dialog) => void dialog.accept());
    await list(page).getByRole('link', { name: /Druckerei/ }).click();
    await expect(detail(page).getByRole('heading', { name: 'Druckerei' })).toBeFocused();
    const field = page.getByLabel('Suchen');
    await field.fill('Bäckerei');
    await opened(page, 'Bäckerei');
    await field.fill('');
    await opened(page, 'Druckerei');

    // Auch wenn dabei ein Treffer gelöscht wurde.
    await field.fill('Bäckerei');
    await detail(page).getByRole('button', { name: 'Nachricht löschen' }).click();
    await expect(detail(page)).toBeEmpty();
    await field.fill('');
    await opened(page, 'Druckerei');
  });

  test('also brings back what had opened by itself, unless it is gone', async ({ page }) => {
    await openInbox(page, { data: { leads: { a, b, c } } });
    page.on('dialog', (dialog) => void dialog.accept());
    await detail(page).getByRole('button', { name: 'Abgeschlossen' }).click();
    await expect(list(page).getByText('Autohaus')).toHaveCount(0);
    const field = page.getByLabel('Suchen');
    await field.fill('Druckerei');
    await opened(page, 'Druckerei');
    await field.fill('');
    await opened(page, 'Autohaus');

    // Gelöscht, während gesucht wurde.
    await detail(page).getByRole('button', { name: 'Neu' }).click();
    await field.fill('Autohaus');
    await detail(page).getByRole('button', { name: 'Nachricht löschen' }).click();
    await expect(detail(page)).toBeEmpty();
    await field.fill('');
    await opened(page, 'Bäckerei');
  });

  test('never opens a closed request under „Offen“', async ({ page }) => {
    await openInbox(page, { path: '/admin#status=alle&eintrag=bewerbungen.j1', data: { leads: { a, b }, job_applications: { j1: job() } } });
    await opened(page, 'Amira Beispiel');
    await page.getByLabel('Suchen').fill('Bäckerei');
    await list(page).getByRole('link', { name: /^Offen/ }).click();
    await opened(page, 'Bäckerei');
    await page.getByLabel('Suchen').fill('');
    await opened(page, 'Autohaus');
    await expect(list(page).getByRole('link', { name: /Autohaus/ })).toHaveAttribute('aria-current', 'true');
    await expect(page).toHaveURL(/\/admin$/);
  });

  test('keeps the row of the open request in view', async ({ page }) => {
    const some = Object.fromEntries(Array.from({ length: 40 }, (_, i) => [`c${i}`, message({ company: `Firma ${i}`, createdAt: at(new Date(Date.UTC(2026, 11, 29) - i * 3_600_000).toISOString()) })]));
    await openInbox(page, { data: { leads: some } });
    await page.getByLabel('Suchen').fill('Firma 3');
    const row = list(page).getByRole('link', { name: /Firma 35 / });
    await row.click();
    await page.getByLabel('Suchen').fill('');
    await expect(list(page).getByRole('listitem')).toHaveCount(40);
    await expect(row).toBeInViewport({ ratio: 1 });
  });
});

test('keyboard: Enter leads into the open request, and the way back leads to its row', async ({ page }) => {
  await openInbox(page);
  const row = list(page).getByRole('link', { name: /Muster Präzisionstechnik GmbH/ });
  await row.focus();
  await page.keyboard.press('Enter');
  await expect(detail(page).getByRole('heading', { name: 'Muster Präzisionstechnik GmbH' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByRole('button', { name: 'Zurück zur Liste' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(row).toBeFocused();
});

test('filtering keeps the focus where it is, even when nothing is left to show', async ({ page }) => {
  await openInbox(page, { data: { ...three, job_applications: {} } });
  const kind = page.getByLabel('Art');
  await kind.selectOption('Nachrichten');
  await expect(detail(page).getByRole('heading', { name: 'Hausverwaltung Muster' })).toBeVisible();
  await kind.focus();
  await kind.selectOption('Bewerbungen');
  await expect(list(page).getByText('Noch keine Bewerbungen.')).toBeVisible();
  await expect(detail(page)).toBeEmpty();
  await expect(kind).toBeFocused();
});

test('after deleting the last request, the list takes over', async ({ page }) => {
  await openInbox(page, { data: { leads: { c1: message() } } });
  page.on('dialog', (dialog) => void dialog.accept());
  await detail(page).getByRole('button', { name: 'Nachricht löschen' }).click();
  await expect(list(page).getByText('Noch keine Anfragen.')).toBeVisible();
  expect(await page.evaluate(() => document.activeElement?.id)).toBe('liste');
});

test('when the focused row or request disappears, the keyboard goes on next to it', async ({ page }) => {
  await openInbox(page);
  // Jemand anderes schließt ab, worauf gerade der Fokus steht.
  await list(page).getByRole('link', { name: /Muster Präzisionstechnik GmbH/ }).focus();
  await change(page, 'offer_leads', 'o1', { status: 'closed' });
  await expect(list(page).getByRole('link', { name: /Hausverwaltung Muster/ })).toBeFocused();
  // Und löscht, was gerade offen ist.
  await page.keyboard.press('Enter');
  await expect(detail(page).getByRole('heading', { name: 'Hausverwaltung Muster' })).toBeFocused();
  await change(page, 'leads', 'c1', null);
  await expect(detail(page)).toContainText('gibt es nicht mehr');
  await expect(detail(page)).toBeFocused();
});

test('the skip link leads past the whole list into the open request', async ({ page }) => {
  await openInbox(page);
  await expect(detail(page).getByRole('heading', { name: 'Muster Präzisionstechnik GmbH' })).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Zum Inhalt springen' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(detail(page).getByRole('heading', { name: 'Muster Präzisionstechnik GmbH' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(detail(page).getByRole('link', { name: '+49 7721 000001 anrufen' })).toBeFocused();
});

test('Ctrl+click opens a new tab and leaves this one as it is', async ({ page }) => {
  await openInbox(page);
  await expect(detail(page).getByRole('heading', { name: 'Muster Präzisionstechnik GmbH' })).toBeVisible();
  await change(page, 'leads', 'c2', message({ company: 'Hotel Vorlage', status: 'new', createdAt: at('2026-12-30T10:19:00+01:00') }));
  await list(page).getByRole('link', { name: /Hausverwaltung Muster/ }).click({ modifiers: ['Control'] });
  await expect(detail(page).getByRole('heading', { name: 'Muster Präzisionstechnik GmbH' })).toBeVisible();
});

test('signing out leaves neither a request in the address nor on the screen', async ({ page }) => {
  await openInbox(page, { path: '/admin#eintrag=nachrichten.c1' });
  await expect(detail(page).getByRole('heading', { name: 'Hausverwaltung Muster' })).toBeVisible();
  await page.getByRole('button', { name: 'Abmelden' }).click();
  await expect(page.getByRole('button', { name: 'Mit Google anmelden' })).toBeVisible();
  await expect(page).toHaveURL(/\/admin$/);
});

test('signing out asks first while a change is still on its way, and only once', async ({ page }) => {
  await openInbox(page, { writeDelay: 60_000 });
  await detail(page).getByRole('button', { name: 'Kontaktiert' }).click();
  const questions: string[] = [];
  let leave = false;
  page.on('dialog', (dialog) => {
    questions.push(`${dialog.type()}: ${dialog.message()}`);
    void (leave ? dialog.accept() : dialog.dismiss());
  });
  const question = 'confirm: Eine Änderung ist noch nicht gespeichert und geht verloren. Trotzdem abmelden?';
  await page.getByRole('button', { name: 'Abmelden' }).click();
  await expect(detail(page).getByRole('heading', { name: 'Muster Präzisionstechnik GmbH' })).toBeVisible();
  expect(questions).toEqual([question]);
  // Danach fragt der Browser nicht noch einmal.
  leave = true;
  await page.getByRole('button', { name: 'Abmelden' }).click();
  await expect(page.getByRole('button', { name: 'Mit Google anmelden' })).toBeVisible();
  expect(questions).toEqual([question, question]);
});

test('the export opens in German Excel with readable values, one file per kind', async ({ page }) => {
  await openInbox(page);
  await page.getByRole('button', { name: 'CSV exportieren' }).click();
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Bewerbungen 1' }).click()]);
  expect(download.suggestedFilename()).toBe('bewerbungen-2026-12-30.csv');
  const [head, row] = (await readFile(await download.path(), 'utf8')).split('\r\n');
  // Das unsichtbare Zeichen am Anfang sagt Excel, dass Umlaute in UTF-8 stehen.
  expect(head.startsWith('\ufeff"ID";"Name";"Telefon"')).toBe(true);
  expect(row).toContain('"j1";"Amira Beispiel";"0049 170 0000001";"Teilzeit"');
  expect(row).toContain('"Arabisch";"Ja";"Abgelehnt"');
  // Das Menü ist zu, und der Fokus steht wieder am Knopf.
  await expect(page.getByRole('button', { name: 'Bewerbungen 1' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'CSV exportieren' })).toBeFocused();
});

test('waiting, failing and being empty are never mixed up', async ({ page }) => {
  const nothing = page.getByText(/Noch keine|Keine offenen/);
  await openInbox(page, { mode: 'loading' });
  await expect(page.getByText('Anfragen werden geladen …')).toBeVisible();
  await expect(nothing).toHaveCount(0);
  // Auch keine „0“, solange niemand weiß, wie viele es sind.
  await expect(list(page).getByRole('link', { name: 'Offen', exact: true })).toBeVisible();

  for (const [mode, text] of [
    ['offline', /Keine Internetverbindung/],
    ['error', /konnten nicht geladen werden/],
    ['denied', /verwaltung@example\.com.* hat keinen Zugriff/],
  ] as const) {
    await openInbox(page, { mode });
    await expect(page.getByText(text)).toBeVisible();
    await expect(nothing).toHaveCount(0);
  }
  await openInbox(page, { data: {} });
  await expect(page.getByText('Noch keine Anfragen.')).toBeVisible();
});

test.describe('an address that is not confirmed yet', () => {
  const send = (page: Page) => page.getByRole('button', { name: 'Bestätigungs-Mail senden' });
  const proceed = (page: Page) => page.getByRole('button', { name: 'Link geöffnet, weiter' });

  test('is confirmed by mail and then gets in', async ({ page }) => {
    await openInbox(page, { unconfirmed: true });
    await expect(page.getByText(/noch nicht bestätigt/)).toBeVisible();
    await send(page).click();
    await expect(page.getByRole('status').filter({ hasText: 'Mail an verwaltung@example.com gesendet' })).toBeVisible();
    const mails = await page.evaluate(() => (window as unknown as { __admin: { mails: unknown } }).__admin.mails);
    expect(mails).toEqual([{ to: 'verwaltung@example.com', url: `${new URL(page.url()).origin}/admin`, language: 'de' }]);
    // Zu früh: Der Link ist noch nicht geöffnet.
    await proceed(page).click();
    await expect(page.getByText('Bitte zuerst den Link in der Mail öffnen.')).toBeVisible();
    await setUp(page, { linkOpened: true });
    await proceed(page).click();
    await expect(list(page).getByRole('link', { name: /Muster Präzisionstechnik GmbH/ })).toBeVisible();
  });

  test('gets in without another click when the link in the mail leads back here', async ({ page }) => {
    await openInbox(page, { unconfirmed: true, linkOpened: true });
    await expect(list(page).getByRole('link', { name: /Muster Präzisionstechnik GmbH/ })).toBeVisible();
  });

  test('says so when the mail cannot be sent, and can be tried again', async ({ page }) => {
    await openInbox(page, { unconfirmed: true, mailError: 'auth/too-many-requests' });
    await send(page).click();
    await expect(alerts(page).filter({ hasText: 'in einigen Minuten erneut' })).toBeVisible();
    await setUp(page, { mailError: undefined });
    await send(page).click();
    await expect(proceed(page)).toBeVisible();
    await expect(alerts(page)).toHaveCount(1);
  });

  test('is not asked for when the account simply has no access', async ({ page }) => {
    await openInbox(page, { mode: 'denied' });
    await expect(page.getByText(/hat keinen Zugriff/)).toBeVisible();
    await expect(send(page)).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Mit anderem Konto anmelden' })).toBeVisible();
  });
});

test('what lies in the cache is not taken for the answer of the server', async ({ page }) => {
  await openInbox(page, { cached: ['offer_leads/o1', 'leads/c1'], readDelay: 700 });
  await expect(page.getByText('Anfragen werden geladen …')).toBeVisible();
  await expect(page.getByRole('listitem')).toHaveCount(0);
  await expect(list(page).getByRole('link', { name: 'Offen 2' })).toBeVisible();
  // Ohne Verbindung heißt „nicht im Zwischenspeicher“ nicht „gelöscht“.
  await openInbox(page, { path: '/admin#eintrag=nachrichten.c1', mode: 'offline', cached: [] });
  await page.reload();
  await expect(detail(page)).toContainText('Keine Internetverbindung');
});

test('one failing kind does not hide the others', async ({ page }) => {
  await openInbox(page, { modes: { leads: 'error' } });
  await expect(alerts(page)).toContainText('Die Nachrichten konnten nicht geladen werden.');
  await expect(list(page).getByRole('link', { name: 'Offen 1+' })).toBeVisible();
  await page.getByRole('button', { name: 'CSV exportieren' }).click();
  await expect(page.getByRole('button', { name: 'Nachrichten nicht geladen' })).toBeDisabled();
  await expect(list(page).getByRole('link', { name: /Muster Präzisionstechnik GmbH/ })).toBeVisible();
});

test('what did not load can be asked for again', async ({ page }) => {
  await openInbox(page, { path: '/admin#eintrag=nachrichten.c1', modes: { leads: 'error' } });
  await expect(detail(page)).toContainText('Die Anfrage konnte nicht geladen werden.');
  await setUp(page, { modes: {} });
  await page.getByRole('button', { name: 'Erneut laden' }).click();
  await expect(list(page).getByRole('link', { name: /Hausverwaltung Muster/ })).toBeVisible();
  await expect(detail(page).getByRole('heading', { name: 'Hausverwaltung Muster' })).toBeVisible();
  await expect(alerts(page)).toHaveCount(0);
});

test('the link in the mail leads through the sign-in to its request, even if the list does not show it, and says so when it is gone', async ({ page }) => {
  await openInbox(page, { path: '/admin#eintrag=bewerbungen.j1', mode: 'signedOut' });
  await page.getByRole('button', { name: 'Mit Google anmelden' }).click();
  await expect(detail(page).getByRole('heading', { name: 'Amira Beispiel' })).toBeVisible();
  await openInbox(page, { path: '/admin#eintrag=bewerbungen.weg' });
  await page.reload();
  await expect(detail(page)).toContainText('gibt es nicht mehr');
});

test.describe('more than 100', () => {
  const many = Object.fromEntries(
    Array.from({ length: 120 }, (_, i) => [`j${i}`, job({ name: `Person ${i}`, status: 'new', createdAt: at(new Date(Date.UTC(2026, 11, 29) - i * 3_600_000).toISOString()) })]),
  );

  test('older ones can be loaded, and a new one does not push any out', async ({ page }) => {
    await openInbox(page, { data: { job_applications: many } });
    await expect(list(page).getByRole('listitem')).toHaveCount(100);
    await expect(list(page).getByRole('link', { name: 'Offen 100+' })).toBeVisible();
    await list(page).getByRole('button', { name: 'Ältere laden' }).focus();
    await page.keyboard.press('Enter');
    await expect(list(page).getByRole('listitem')).toHaveCount(120);
    await expect(list(page).getByRole('button', { name: 'Ältere laden' })).toHaveCount(0);
    // Mit der Tastatur geht es bei den neuen weiter, nicht am Anfang der Seite.
    expect(await focused(page)).toContain('Person 99');

    await change(page, 'job_applications', 'neu', job({ name: 'Neue Person', status: 'new', createdAt: at('2026-12-30T10:19:00+01:00') }));
    await expect(list(page).getByRole('listitem')).toHaveCount(121);
    await expect(list(page).getByRole('link', { name: /Person 99/ })).toBeVisible();

    // Mehr neue, als die Überlappung fasst: Die Liste endet dort, wo sie nicht mehr vollständig ist, statt etwas auszulassen.
    for (let i = 0; i < 25; i++) await change(page, 'job_applications', `n${i}`, job({ name: `Noch neuer ${i}`, status: 'new', createdAt: at(new Date(Date.UTC(2026, 11, 30, 9, 19, i)).toISOString()) }));
    await expect(list(page).getByRole('listitem')).toHaveCount(100);
    await expect(list(page).getByText('Ältere Bewerbungen sind noch nicht geladen.')).toBeVisible();
  });

  test('older ones that did not load can be asked for again', async ({ page }) => {
    await openInbox(page, { data: { job_applications: many } });
    const older = list(page).getByRole('button', { name: 'Ältere laden' });
    await expect(older).toBeVisible();
    await setUp(page, { mode: 'error' });
    await older.click();
    await expect(alerts(page)).toHaveText('Nicht geladen. Bitte noch einmal versuchen.');
    await expect(list(page).getByRole('listitem')).toHaveCount(100);
    await setUp(page, { mode: 'ready' });
    await older.click();
    await expect(list(page).getByRole('listitem')).toHaveCount(120);
  });

  test('the notice stands where the list stops being complete, and the export says so too', async ({ page }) => {
    // Bewerbung 99 kam am 25. Dezember, die Besichtigung am 1.: Dazwischen fehlen 20 Bewerbungen.
    await openInbox(page, { data: { job_applications: many, offer_leads: { o1: offer({ createdAt: at('2026-12-01T08:00:00+01:00') }) } } });
    const order = await list(page).evaluate((element) => {
      const text = element.textContent ?? '';
      return ['Person 99', 'Ältere Bewerbungen sind noch nicht geladen.', 'Muster Präzisionstechnik GmbH'].map((part) => text.indexOf(part));
    });
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(order[0]).toBeGreaterThan(0);
    await page.getByRole('button', { name: 'CSV exportieren' }).click();
    await expect(page.getByRole('button', { name: 'Bewerbungen die neuesten 100' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Besichtigungen 1' })).toBeVisible();
  });

  test('only list and request scroll, never the page around them', async ({ page }) => {
    await openInbox(page, { data: { job_applications: many, leads: { c1: message({ status: 'new', message: 'Eine Zeile.\n'.repeat(80), createdAt: at('2026-12-30T09:00:00+01:00') }) } } });
    await expect(detail(page).getByRole('heading', { name: 'Hausverwaltung Muster' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight)).toBe(0);
    // Nach einem Klick in den Text blättert auch die Tastatur.
    await detail(page).getByText('Eine Zeile.').click();
    await page.keyboard.press('PageDown');
    await expect.poll(() => detail(page).evaluate((element) => element.scrollTop)).toBeGreaterThan(200);
  });
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
  const many = Object.fromEntries(
    Array.from({ length: 30 }, (_, i) => [`c${i}`, message({ company: `Firma ${i}`, phone: '07721 000003', status: 'new', createdAt: at(new Date(Date.UTC(2026, 11, 29) - i * 3_600_000).toISOString()) })]),
  );

  test('list, tap, call, and back to the same place in the list', async ({ page }) => {
    await openInbox(page, { data: { ...three, leads: many } });
    await expect(detail(page)).toBeHidden();
    const row = list(page).getByRole('link', { name: /Firma 20 / });
    await row.scrollIntoViewIfNeeded();
    const before = await page.evaluate(() => window.scrollY);
    expect(before).toBeGreaterThan(500);
    await row.click();
    await expect(page.getByRole('heading', { name: 'Firma 20' })).toBeFocused();
    await expect(list(page)).toBeHidden();
    await expect(page.getByRole('link', { name: 'Anrufen' })).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => window.scrollY)).toBe(0);

    // „Zurück“ am Gerät und „Zurück zur Liste“ auf der Seite führen beide an dieselbe Stelle.
    await page.goBack();
    await expect(row).toBeFocused();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(before);
    await row.click();
    await page.getByRole('button', { name: 'Zurück zur Liste' }).click();
    await expect(row).toBeFocused();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(before);
  });

  test('the row is in view again after a filter change and after a reload', async ({ page }) => {
    await openInbox(page, { data: { ...three, leads: many } });
    await list(page).getByRole('link', { name: /^Alle/ }).click();
    const first = list(page).getByRole('link', { name: /Muster Präzisionstechnik GmbH/ });
    await first.click();
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    await page.goBack();
    await expect(first).toBeInViewport();
    await expect(first).toBeFocused();

    const far = list(page).getByRole('link', { name: /Firma 25 / });
    await far.click();
    await page.reload();
    await expect(page.getByRole('heading', { name: 'Firma 25' })).toBeVisible();
    await page.goBack();
    await expect(far).toBeInViewport();
    await expect(far).toBeFocused();
  });

  test('after closing or deleting, the list goes on at the same place', async ({ page }) => {
    await openInbox(page, { data: { leads: many }, writeDelay: 300 });
    await list(page).getByRole('link', { name: /Firma 7 / }).click();
    const text = detail(page).getByText('wir suchen einen Winterdienst');
    const before = (await text.boundingBox())!.y;
    await page.getByLabel('Status').selectOption('closed');
    await expect(detail(page).getByText('Wird gespeichert …')).toBeVisible();
    expect((await text.boundingBox())!.y).toBe(before);
    await expect(page.getByText('Gespeichert. Löschdatum: 30.03.2027')).toBeVisible();
    expect((await text.boundingBox())!.y).toBe(before);
    await page.getByRole('button', { name: 'Zurück zur Liste' }).click();
    await expect(list(page).getByRole('link', { name: /Firma 8 / })).toBeFocused();

    page.on('dialog', (dialog) => void dialog.accept());
    await list(page).getByRole('link', { name: /Firma 8 / }).click();
    await page.getByRole('button', { name: 'Nachricht löschen' }).click();
    await expect(list(page).getByRole('link', { name: /Firma 9 / })).toBeFocused();

    // Wer während des Löschens schon zurück ist, bleibt in der Liste.
    await list(page).getByRole('link', { name: /Firma 9 / }).click();
    await page.getByRole('button', { name: 'Nachricht löschen' }).click();
    await page.goBack();
    await expect(list(page).getByRole('link', { name: /Firma 9 / })).toHaveCount(0);
    await page.waitForTimeout(500);
    await expect(page).toHaveURL(/\/admin$/);
    await expect(list(page).getByRole('link', { name: /Firma 10 / })).toBeVisible();
  });

  test('the bar at the bottom covers nothing, and gives way when the screen is low', async ({ page }) => {
    await openInbox(page, { path: '/admin#eintrag=besichtigungen.o1' });
    const call = page.getByRole('link', { name: 'Anrufen' });
    const remove = page.getByRole('button', { name: 'Anfrage löschen' });
    await expect(remove).toBeAttached();
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    expect((await remove.boundingBox())!.y + (await remove.boundingBox())!.height).toBeLessThan((await call.boundingBox())!.y);
    // 400 % Zoom auf einem kleinen Laptop.
    await page.setViewportSize({ width: 320, height: 180 });
    expect(await call.evaluate((element) => getComputedStyle(element.parentElement!).position)).toBe('static');
  });

  test('a double tap opens the request and nothing else', async ({ page }) => {
    await openInbox(page, { data: { ...three, leads: many } });
    await page.evaluate(() => {
      const target = window as unknown as { taps: string[] };
      target.taps = [];
      document.addEventListener('click', (event) => target.taps.push((event.target as Element).closest('a, button')?.textContent ?? '-'));
    });
    // Eine Zeile, an deren Stelle gleich „Anrufen“ und „E-Mail“ stehen.
    const row = list(page).getByRole('link', { name: /Firma 6 / });
    const y = 800;
    await row.evaluate((element, goal) => window.scrollBy({ top: element.getBoundingClientRect().top + 30 - goal, behavior: 'instant' }), y);
    await page.touchscreen.tap(100, y);
    await page.touchscreen.tap(100, y);
    await expect(page.getByRole('heading', { name: 'Firma 6' })).toBeVisible();
    // Kommt der zweite Tipp noch vor dem Wechsel, trifft er dieselbe Zeile. Nur etwas anderes darf er nicht treffen.
    const taps = await page.evaluate(() => (window as unknown as { taps: string[] }).taps.map((text) => text.slice(0, 7)));
    expect([...new Set(taps)]).toEqual(['Firma 6']);
    // Danach zählt jeder Tipp wieder, und ein einziger führt zurück.
    await page.waitForTimeout(600);
    await page.getByRole('button', { name: 'Zurück zur Liste' }).tap();
    await expect(row).toBeFocused();

    // Zwei Klicks, bevor sich die Seite überhaupt ändern konnte: „n neu“ ist ein Schritt, und zurück geht es nur bis zur Liste.
    const twice = (element: HTMLElement | SVGElement) => [1, 2].forEach(() => element.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })));
    await page.getByRole('link', { name: '31 neu' }).evaluate(twice);
    await expect(page.getByRole('heading', { name: 'Muster Präzisionstechnik GmbH' })).toBeVisible();
    await page.waitForTimeout(600);
    await page.getByRole('button', { name: 'Zurück zur Liste' }).evaluate(twice);
    await expect(list(page)).toBeVisible();
    await expect(page).toHaveURL(/\/admin$/);
  });

  test('call and status are in reach, whatever the length of the request', async ({ page }) => {
    await openInbox(page, { path: '/admin#eintrag=besichtigungen.o1', data: { ...three, offer_leads: { o1: offer({ serviceDetails: { specialRequirements: 'Eine Zeile.\n'.repeat(80) } }) } } });
    await expect(page.getByRole('link', { name: 'Anrufen' })).toBeInViewport({ ratio: 1 });
    await expect(page.getByLabel('Status')).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole('link', { name: 'E-Mail' })).toHaveAttribute('href', 'mailto:einkauf@muster.example');
    await page.getByLabel('Status').selectOption('contacted');
    await expect(page.getByText('Gespeichert', { exact: true })).toBeVisible();
    // Ohne Liste davor führt „Zurück zur Liste“ trotzdem dorthin.
    await page.getByRole('button', { name: 'Zurück zur Liste' }).click();
    await expect(list(page).getByRole('link', { name: /Muster Präzisionstechnik GmbH/ })).toBeFocused();
  });
});

for (const width of [1280, 768, 390]) {
  test(`filtering and searching never move the list at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await openInbox(page);
    const top = () => page.locator('#liste').evaluate((element) => element.getBoundingClientRect().top);
    await expect(list(page).getByRole('listitem').first()).toBeVisible();
    const before = await top();
    for (const kind of ['Besichtigungen', 'Nachrichten', 'Bewerbungen', 'Alle Arten']) {
      await page.getByLabel('Art').selectOption(kind);
      expect(await top(), kind).toBe(before);
    }
    await page.getByLabel('Suchen').fill('muster');
    expect(await top()).toBe(before);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  });
}

for (const width of [1280, 390]) {
  test(`list and request have no accessibility violations at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ['/admin#status=alle', '/admin#eintrag=nachrichten.c1', '/admin#status=alle&eintrag=bewerbungen.j1']) {
      await openInbox(page, { path });
      await expect(page.getByText(width === 390 && path.includes('eintrag') ? 'Zurück zur Liste' : 'Muster Präzisionstechnik GmbH').first()).toBeVisible();
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target.join(' ')) }))).toEqual([]);
      await page.goto('about:blank');
    }
  });
}
