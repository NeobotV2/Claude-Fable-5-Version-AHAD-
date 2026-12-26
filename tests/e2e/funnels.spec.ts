import { expect, test, type Page } from '@playwright/test';
import type {} from '../../src/lib/early-tap';

/**
 * Ein Klick an derselben Stelle direkt nach einem Schrittwechsel gilt als Doppeltipp
 * und wird ignoriert (useDoubleTapGuard). Tests klicken schneller als Menschen.
 */
const afterStepChange = (page: Page) => page.waitForTimeout(550);

type CapturedLead = { type?: string; data?: Record<string, unknown>; idempotencyKey?: string };

async function captureLeadEndpoint(page: Page) {
  let captured: CapturedLead | null = null;
  await page.route('**/api/send-email', async (route) => {
    captured = route.request().postDataJSON() as CapturedLead;
    await route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({
        success: true,
        accepted: true,
        requestId: 'e2e-request',
        leadId: 'e2e-lead',
        duplicate: false,
        notificationSent: true,
      }),
    });
  });
  return () => captured;
}

test('offer funnel completes with one contact channel and preserves PII-free attribution', async ({ page }) => {
  const captured = await captureLeadEndpoint(page);
  await page.goto('/angebot?service=unterhaltsreinigung&utm_source=e2e&utm_campaign=funnel');

  await page.getByRole('button', { name: /Büro & Verwaltung/ }).click();
  await afterStepChange(page);
  await page.getByRole('button', { name: /^Weiter/ }).click();
  await afterStepChange(page);
  await page.getByRole('button', { name: 'Unter 500 m²' }).click();
  await page.getByRole('button', { name: 'Täglich' }).click();
  await page.getByRole('button', { name: /^Weiter/ }).click();
  await afterStepChange(page);
  await page.getByLabel('Ihr Name *').fill('E2E Kontakt');
  await page.getByLabel('E-Mail').fill('e2e@example.com');
  await page.getByRole('button', { name: 'Besichtigung anfragen' }).click();

  await expect(page.getByRole('heading', { name: /Anfrage übermittelt/i })).toBeVisible();
  // Die Dankeseite nennt den Ablauf und den angegebenen Kontaktweg, aber keine
  // Bestätigungsmail, solange der Server keine verschickt hat.
  await expect(page.getByText('e2e@example.com')).toBeVisible();
  await expect(page.getByText(/Bestätigung per E-Mail/)).toHaveCount(0);
  const payload = captured();
  expect(payload?.type).toBe('offer_lead');
  expect(payload?.idempotencyKey).toMatch(/^[A-Za-z0-9_-]{16,128}$/);
  expect(payload?.data?.phone).toBe('');
  expect(payload?.data?.companyName).toBe('');
  expect(payload?.data?.location).toBe('');
  expect((payload?.data?.attribution as Record<string, unknown>)?.utmSource).toBe('e2e');
});

test('browser back button returns to the previous funnel step instead of leaving', async ({ page }) => {
  await page.goto('/angebot');
  await page.getByRole('button', { name: /Büro & Verwaltung/ }).click();
  await afterStepChange(page);
  await expect(page.getByRole('heading', { name: 'Welche Leistungen benötigen Sie?' })).toBeVisible();

  await page.goBack();
  await expect(page).toHaveURL(/\/angebot$/);
  await expect(page.getByRole('heading', { name: 'Um welches Objekt geht es?' })).toBeVisible();

  await page.goForward();
  await expect(page.getByRole('heading', { name: 'Welche Leistungen benötigen Sie?' })).toBeVisible();
  await page.getByRole('button', { name: 'Zurück' }).click();
  await expect(page.getByRole('heading', { name: 'Um welches Objekt geht es?' })).toBeVisible();
});

test('contact form accepts email without phone and optional company through the server endpoint', async ({ page }) => {
  const captured = await captureLeadEndpoint(page);
  await page.goto('/kontakt');

  await page.getByLabel('Ihr Name *').fill('E2E Kontakt');
  await page.getByLabel('E-Mail').fill('kontakt@example.com');
  await page.getByLabel('Ihre Nachricht *').fill('Automatisierter Integrations-Smoke-Test.');
  await page.getByRole('button', { name: 'Nachricht senden' }).click();

  await expect(page.getByRole('heading', { name: 'Nachricht übermittelt' })).toBeVisible();
  expect(captured()?.type).toBe('contact');
  expect(captured()?.data?.company).toBe('');
  expect(captured()?.data?.phone).toBe('');
  // Ohne Auswahl darf keine Leistung gemeldet werden.
  expect(captured()?.data?.serviceType).toBe('Noch offen');
});

test('application profile reaches the API without WhatsApp consent', async ({ page }) => {
  const captured = await captureLeadEndpoint(page);
  await page.goto('/karriere/bewerbung?profile=reinigungskraft-vs');

  await page.getByRole('button', { name: /Deutsch/ }).click();
  await page.getByRole('button', { name: /Vollzeit:/ }).click();
  await afterStepChange(page);
  await page.getByRole('button', { name: /Unterhaltsreinigung/ }).click();
  await afterStepChange(page);
  await page.getByRole('button', { name: 'Ja, ich habe Erfahrung' }).click();
  await page.getByRole('button', { name: 'Ab sofort' }).click();
  await page.getByRole('radio', { name: 'Ich habe ein Auto' }).check();
  await page.getByRole('button', { name: 'Weiter' }).click();
  await afterStepChange(page);
  await page.getByLabel('Vor- und Nachname').fill('E2E Bewerber');
  await page.getByLabel('Handynummer').fill('0170 1234567');
  await page.getByRole('button', { name: 'Bewerbung absenden' }).click();

  await expect(page.getByRole('heading', { name: 'Bewerbung gesendet' })).toBeVisible();
  await expect(page.getByRole('status').filter({ hasText: 'Bewerbung gesendet' })).toContainText('Wir melden uns persönlich unter 0170 1234567 bei dir.');
  const payload = captured();
  expect(payload?.type).toBe('job_application');
  expect(payload?.data?.jobId).toBe('reinigungskraft-vs');
  expect(payload?.data?.whatsappOptIn).toBe(false);
});

/** Langsame Verbindung: Die Seite ist zu sehen, das Formular reagiert erst später. */
async function openWithSlowScripts(page: Page, url: string) {
  let release = () => {};
  const released = new Promise<void>((resolve) => { release = resolve; });
  await page.route('**/assets/*.js', async (route) => {
    await released;
    await route.continue();
  });
  await page.goto(url, { waitUntil: 'commit' });
  await page.waitForFunction(() => '__earlyTap' in window);
  return release;
}

test('a tap on an object type counts even before the form has loaded', async ({ page }) => {
  const release = await openWithSlowScripts(page, '/angebot?service=unterhaltsreinigung&utm_source=e2e');
  const step2 = page.getByRole('heading', { name: 'Welche Leistungen benötigen Sie?' });

  await page.getByRole('button', { name: /Büro & Verwaltung/ }).click();
  // Wer sich umentscheidet, bekommt die letzte Wahl, und sie ist sofort zu sehen.
  const industry = page.getByRole('button', { name: /Industrie & Produktion/ });
  await industry.click();
  await expect(industry).toHaveCSS('border-top-color', 'rgb(13, 107, 56)');
  await expect(page.locator('[data-tapped]')).toHaveCount(1);
  await expect(step2).toHaveCount(0);

  release();
  await expect(step2).toBeVisible();
  // Genau ein Schritt weiter, die Leistung aus der Adresse bleibt vorgewählt.
  await expect(page.getByRole('status').filter({ hasText: 'Schritt 2 von 4' })).toHaveCount(1);
  await expect(pressed(page)).toHaveText([/Unterhaltsreinigung/]);
  expect(new URL(page.url()).search).toBe('?service=unterhaltsreinigung&utm_source=e2e');

  await page.goBack();
  await expect(page.getByRole('heading', { name: 'Um welches Objekt geht es?' })).toBeVisible();
  await expect(pressed(page)).toHaveText([/Industrie & Produktion/]);
});

test('a tap at the very moment the form starts is not overwritten by the start values', async ({ page }) => {
  // Der Klick fällt zwischen das Anzeigen des Formulars und das Laden der Startwerte.
  await page.addInitScript(() => {
    window.__earlyTap = {
      value: '',
      stop: () => queueMicrotask(() => document.querySelector<HTMLElement>('[data-early-tap="buero"]')?.click()),
    };
  });
  await page.goto('/angebot?service=unterhaltsreinigung');
  await expect(page.getByRole('heading', { name: 'Welche Leistungen benötigen Sie?' })).toBeVisible();
  await expect(pressed(page)).toHaveText([/Unterhaltsreinigung/]);
});

test('a tap on a language counts even before the application form has loaded', async ({ page }) => {
  const release = await openWithSlowScripts(page, '/karriere/bewerbung');
  await page.getByRole('button', { name: /Türkçe/ }).click();
  release();
  await expect(page.getByRole('heading', { name: 'Wähle deine Sprache' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: /Tam Zamanlı/ })).toBeVisible();
});

const pressed = (page: Page) => page.locator('main button[aria-pressed="true"]');

test('the form preselects the service of the page the visitor comes from last', async ({ page }) => {
  const step2 = page.getByRole('heading', { name: 'Welche Leistungen benötigen Sie?' });

  await page.goto('/leistungen/unterhaltsreinigung');
  await page.locator('main a[href^="/angebot"]').first().click();
  await page.getByRole('button', { name: /Büro & Verwaltung/ }).click();
  await afterStepChange(page);
  await expect(step2).toBeVisible();
  await expect(pressed(page)).toHaveText([/Unterhaltsreinigung/]);

  // Zweiter Besuch über eine andere Leistung: Die Objektart ist bekannt, die
  // nie bestätigte alte Vorauswahl ist weg.
  await page.goto('/leistungen/glas-fassadenreinigung');
  await page.locator('main a[href^="/angebot"]').first().click();
  await expect(step2).toBeVisible();
  await expect(pressed(page)).toHaveText([/Glas- & Fassadenreinigung/]);
});

test('an industry page skips step 1 and a location page suggests the region', async ({ page }) => {
  await page.goto('/branchen/medizintechnik');
  await page.locator('main a[href^="/angebot"]').first().click();
  await expect(page.getByRole('heading', { name: 'Welche Leistungen benötigen Sie?' })).toBeVisible();
  await expect(page.locator('main')).toContainText('Medizintechnik & sensible Bereiche');
  await page.getByRole('button', { name: 'Ändern', exact: true }).click();
  await expect(pressed(page)).toHaveText(/Medizintechnik & sensible Bereiche/);

  await page.goto('/standorte/stuttgart');
  await page.locator('main a[href^="/angebot"]').first().click();
  await page.getByRole('button', { name: /Büro & Verwaltung/ }).click();
  await afterStepChange(page);
  await page.getByRole('button', { name: /^Unterhaltsreinigung/ }).click();
  await page.getByRole('button', { name: /^Weiter/ }).click();
  await afterStepChange(page);
  await page.getByRole('button', { name: 'Unter 500 m²' }).click();
  await page.getByRole('button', { name: 'Täglich' }).click();
  await page.getByRole('button', { name: /^Weiter/ }).click();
  await afterStepChange(page);
  await expect(page.getByLabel(/PLZ \/ Ort/)).toHaveValue('Raum Stuttgart');
});

test('on a phone the main button comes first and a missing contact channel focuses its field', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/angebot?service=unterhaltsreinigung&objekt=buero-verwaltung');
  const above = async (first: RegExp, second: RegExp) => {
    const a = await page.locator('main').getByRole('button', { name: first }).boundingBox();
    const b = await page.locator('main').getByRole('button', { name: second }).boundingBox();
    expect(a!.y).toBeLessThan(b!.y);
  };
  await expect(page.getByRole('heading', { name: 'Welche Leistungen benötigen Sie?' })).toBeVisible();
  await above(/^Weiter/, /Zurück/);
  await page.getByRole('button', { name: /^Weiter/ }).click();
  await afterStepChange(page);

  // Zusatzwünsche sind eingeklappt, bleiben aber erreichbar.
  await expect(page.getByRole('button', { name: 'Auditfähige Nachweise' })).toBeHidden();
  await page.getByRole('button', { name: /Besondere Wünsche/ }).click();
  await page.getByRole('button', { name: 'Auditfähige Nachweise' }).click();
  await expect(page.getByRole('button', { name: /Besondere Wünsche/ })).toContainText('1 gewählt');

  await page.getByRole('button', { name: 'Unter 500 m²' }).click();
  await page.getByRole('button', { name: 'Täglich' }).click();
  await page.getByRole('button', { name: /^Weiter/ }).click();
  await afterStepChange(page);
  await above(/Besichtigung anfragen/, /Zurück/);
  await page.getByLabel('Ihr Name *').fill('E2E Kontakt');
  await page.locator('main').getByRole('button', { name: 'Besichtigung anfragen' }).click();
  await expect(page.getByRole('alert')).toContainText('E-Mail-Adresse oder Telefonnummer');
  await expect(page.getByLabel('E-Mail')).toBeFocused();
});

test('a double tap on step 1 selects nothing on step 2', async ({ page }) => {
  await page.goto('/angebot');
  const card = page.getByRole('button', { name: /Büro & Verwaltung/ });
  await expect(card).toBeVisible();
  await page.waitForLoadState('networkidle');
  await card.dblclick();
  await expect(page.getByRole('heading', { name: 'Welche Leistungen benötigen Sie?' })).toBeVisible();
  await page.waitForTimeout(300);
  await expect(pressed(page)).toHaveCount(0);
});

test('contact details survive a detour to the contact form and are gone after sending', async ({ page }) => {
  await captureLeadEndpoint(page);
  await page.goto('/angebot?service=unterhaltsreinigung&objekt=buero-verwaltung');
  await page.getByRole('button', { name: /^Weiter/ }).click();
  await afterStepChange(page);
  await page.getByRole('button', { name: 'Unter 500 m²' }).click();
  await page.getByRole('button', { name: 'Täglich' }).click();
  await page.getByRole('button', { name: /^Weiter/ }).click();
  await afterStepChange(page);
  await page.getByLabel('Ihr Name *').fill('Eva Beispiel');
  await page.getByLabel('E-Mail').fill('eva@example.com');

  await page.getByRole('link', { name: 'kurze Nachricht senden' }).click();
  await expect(page.getByLabel('Ihr Name *')).toHaveValue('Eva Beispiel');
  await expect(page.getByLabel('E-Mail')).toHaveValue('eva@example.com');
  expect(await page.evaluate(() => JSON.stringify({ ...sessionStorage, ...localStorage }))).not.toContain('eva@example.com');

  await page.goBack();
  await expect(page.getByLabel('Ihr Name *')).toHaveValue('Eva Beispiel');
  await page.locator('main').getByRole('button', { name: 'Besichtigung anfragen' }).click();
  await expect(page.getByRole('heading', { name: 'Anfrage übermittelt' })).toBeVisible();
  await expect(page.getByText('eva@example.com')).toBeVisible();

  // Der WhatsApp-Text knüpft an die Anfrage an, im Kopf fehlt der überflüssige Knopf.
  await expect(page.getByRole('link', { name: 'Per WhatsApp schreiben' })).toHaveAttribute('href', /Besichtigung%20angefragt/);
  await expect(page.getByRole('banner').getByRole('link', { name: 'Besichtigung anfragen' })).toHaveCount(0);

  // Von einer anderen Seite öffnet „Besichtigung anfragen“ ein leeres Formular statt derselben Dankeseite.
  await page.getByRole('link', { name: 'Zurück zur Startseite' }).click();
  await page.getByRole('banner').getByRole('link', { name: 'Besichtigung anfragen' }).click();
  await expect(page.getByRole('heading', { name: 'Um welches Objekt geht es?' })).toBeVisible();
  await expect(pressed(page)).toHaveCount(0);
});

test('a rejected phone number is marked at its own field', async ({ page }) => {
  await page.route('**/api/send-email', (route) =>
    route.fulfill({
      status: 400,
      contentType: 'application/json',
      body: JSON.stringify({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Bitte prüfen Sie Ihre Eingaben.', fields: { phone: 'Bitte prüfen Sie die Telefonnummer.' } },
      }),
    }),
  );
  await page.goto('/kontakt');
  await page.getByLabel('Ihr Name *').fill('E2E Kontakt');
  await page.getByLabel('E-Mail').fill('kontakt@example.com');
  await page.getByLabel('Telefon').fill('123');
  await page.getByLabel('Ihre Nachricht *').fill('Automatisierter Test.');
  await page.getByRole('button', { name: 'Nachricht senden' }).click();
  await expect(page.getByLabel('Telefon')).toBeFocused();
  await expect(page.getByLabel('Telefon')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByLabel('E-Mail')).not.toHaveAttribute('aria-invalid', 'true');
});
