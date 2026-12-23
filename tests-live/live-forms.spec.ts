import { expect, test, type Page } from '@playwright/test';

/**
 * Live-Funktionstest gegen www.ahad-cleaning.de: füllt die drei Formulare wie
 * ein Besucher aus und protokolliert die Antwort von /api/send-email.
 * Erzeugt echte, als TEST markierte Anfragen. Nur manuell/gezielt ausführen.
 */
const STAMP = new Date().toISOString().slice(0, 16).replace('T', ' ');
const MARK = `TEST Funktionsprüfung ${STAMP} UTC (bitte ignorieren)`;

/** Schutz gegen Doppeltipp: Klicks direkt nach einem Schrittwechsel zählen nicht. */
const afterStepChange = (page: Page) => page.waitForTimeout(550);

async function submitAndReport(page: Page, label: string, submit: () => Promise<void>) {
  // Der Spamschutz verwirft Anfragen unter 500 ms still und antwortet trotzdem mit Erfolg.
  await page.waitForTimeout(1500);
  const responsePromise = page.waitForResponse((r) => r.url().includes('/api/send-email') && r.request().method() === 'POST', { timeout: 45_000 });
  await submit();
  const response = await responsePromise;
  const body = await response.text();
  console.log(`\n### ${label}: HTTP ${response.status()} ${body}`);
  expect.soft(JSON.parse(body).notificationSent, `${label}: interne Mail verschickt`).toBe(true);
  // „stored: true“ meldet auch der Spamschutz; erst mit leadId ist die Anfrage wirklich gespeichert.
  expect.soft(JSON.parse(body).stored && Boolean(JSON.parse(body).leadId), `${label}: in der Datenbank gespeichert`).toBe(true);
  // Bewerbungen bekommen bewusst keine Bestätigung per E-Mail.
  if (label !== 'Bewerbung') expect.soft(JSON.parse(body).confirmationSent, `${label}: Bestätigung an den Kunden verschickt`).toBe(true);
  await page.waitForTimeout(1500);
  const alert = page.getByRole('alert');
  if (await alert.count()) console.log(`### ${label}: Fehlermeldung im Formular: ${(await alert.first().innerText()).replace(/\s+/g, ' ')}`);
  return response;
}

test('Website zeigt den aktuellen Stand', async ({ page }) => {
  await page.goto('/');
  const text = await page.locator('main').innerText();
  console.log(`\n### Startseite: Zusagen=${text.includes('Drei Zusagen')} Vorher/Nachher-Behauptung=${text.includes('von uns betreuten Objekt')}`);
  await expect.soft(page.getByRole('heading', { name: /Drei Zusagen/ })).toBeVisible();
  expect.soft(text).not.toContain('von uns betreuten Objekt');
  expect.soft(await page.locator('img[src*="vorher"], img[src*="nachher"]').count()).toBe(0);
  await page.goto('/leistungen/unterhaltsreinigung');
  await expect.soft(page.getByText('kostenfrei bei berechtigter Reklamation')).toBeVisible();
  await page.goto('/kontakt');
  await expect.soft(page.getByText('Ihr Ansprechpartner für Angebote')).toBeVisible();
});

test('Kontaktformular', async ({ page }) => {
  await page.goto('/kontakt');
  await page.getByLabel('Ihr Name *').fill(MARK);
  await page.getByLabel('Unternehmen (optional)').fill('AHAD Website-Test');
  await page.getByLabel('E-Mail').fill('info@ahad-cleaning.de');
  await page.getByLabel('Ihre Nachricht *').fill(`${MARK}. Automatischer Funktionstest des Kontaktformulars.`);
  const res = await submitAndReport(page, 'Kontakt', () => page.getByRole('button', { name: 'Nachricht senden' }).click());
  expect.soft(res.status(), 'Kontakt: Serverantwort').toBeLessThan(300);
  await expect.soft(page.getByRole('heading', { name: 'Nachricht übermittelt' })).toBeVisible();
});

test('Angebots-Funnel', async ({ page }) => {
  await page.goto('/angebot?service=unterhaltsreinigung&utm_source=funktionstest');
  // Ein Klick vor der Hydration geht verloren; protokollieren, wie oft das passiert.
  let attempts = 0;
  await expect(async () => {
    attempts += 1;
    await page.getByRole('button', { name: /Büro & Verwaltung/ }).click();
    await expect(page.getByRole('button', { name: /^Weiter/ })).toBeVisible({ timeout: 1_500 });
  }).toPass({ timeout: 20_000 });
  console.log(`### Angebot: Klicks bis Schritt 2: ${attempts}`);
  await afterStepChange(page);
  await page.getByRole('button', { name: /^Weiter/ }).click();
  await afterStepChange(page);
  await page.getByRole('button', { name: 'Unter 500 m²' }).click();
  await page.getByRole('button', { name: 'Täglich' }).click();
  await page.getByRole('button', { name: /^Weiter/ }).click();
  await afterStepChange(page);
  await page.getByLabel('Ihr Name *').fill(MARK);
  await page.getByLabel('E-Mail').fill('info@ahad-cleaning.de');
  const res = await submitAndReport(page, 'Angebot', () => page.getByRole('button', { name: 'Besichtigung anfragen' }).click());
  expect.soft(res.status(), 'Angebot: Serverantwort').toBeLessThan(300);
  await expect.soft(page.getByRole('heading', { name: /Anfrage übermittelt/i })).toBeVisible();
});

test('Bewerbungs-Funnel', async ({ page }) => {
  await page.goto('/karriere/bewerbung');
  await expect(async () => {
    await page.getByRole('button', { name: /Deutsch/ }).click();
    await expect(page.getByRole('button', { name: /Vollzeit:/ })).toBeVisible({ timeout: 1_500 });
  }).toPass({ timeout: 20_000 });
  await afterStepChange(page);
  await page.getByRole('button', { name: /Vollzeit:/ }).click();
  await afterStepChange(page);
  await page.getByRole('button', { name: /Hausmeisterservice/ }).click();
  await afterStepChange(page);
  await page.getByRole('button', { name: 'Ja, ich habe Erfahrung' }).click();
  await page.getByRole('button', { name: 'Ab sofort' }).click();
  await page.getByRole('radio', { name: 'Ich habe ein Auto' }).check();
  await page.getByRole('button', { name: 'Weiter' }).click();
  await afterStepChange(page);
  await page.getByLabel('Vor- und Nachname').fill(MARK);
  await page.getByLabel('Handynummer').fill('07721 9447915');
  const res = await submitAndReport(page, 'Bewerbung', () => page.getByRole('button', { name: 'Bewerbung absenden' }).click());
  expect.soft(res.status(), 'Bewerbung: Serverantwort').toBeLessThan(300);
  await expect.soft(page.getByRole('heading', { name: 'Bewerbung gesendet' })).toBeVisible();
});
