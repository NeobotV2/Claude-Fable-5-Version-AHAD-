import { expect, test, type Page } from '@playwright/test';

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
  await expect(page.getByRole('button', { name: /Vollzeit:/ })).toBeVisible();
  await afterStepChange(page);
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

const pressed = (page: Page) => page.locator('main [aria-pressed="true"]');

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

/**
 * Hält JavaScript zurück, bis der Test es freigibt: So lange zeigt der Browser
 * nur die vorgerenderte Seite, wie bei einer langsamen Verbindung.
 */
async function holdScripts(page: Page, pattern: string) {
  let release = () => {};
  const released = new Promise<void>((resolve) => { release = resolve; });
  await page.route(pattern, async (route) => {
    await released;
    await route.continue();
  });
  return release;
}

/** Messereignisse in der Reihenfolge, in der die Seite sie meldet. */
const trackedEvents = (page: Page) =>
  page.evaluate(() =>
    ((window as unknown as { vaq?: [string, { name: string; data?: Record<string, unknown> }][] }).vaq ?? [])
      .filter((entry) => entry[0] === 'event')
      .map((entry) => (entry[1].data?.step ? `${entry[1].name} ${entry[1].data.step}` : entry[1].name)),
  );

const markDocument = (page: Page) => page.evaluate(() => { document.documentElement.dataset.sameDocument = 'yes'; });
const expectSameDocument = (page: Page) => expect(page.locator('html')).toHaveAttribute('data-same-document', 'yes');

// Zwei Zeitfenster: Es läuft noch gar kein JavaScript, oder die Website läuft
// schon, nur der Teil mit dem Formular fehlt noch.
for (const [phase, scripts] of [
  ['before any script has loaded', '/assets/*.js'],
  ['while only the form is still loading', '/assets/*Funnel-*.js'],
] as const) {
  test(`offer funnel: a click ${phase} leads to step 2 and keeps the address`, async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    const captured = await captureLeadEndpoint(page);
    const release = await holdScripts(page, `**${scripts}`);
    const address = '/angebot?service=unterhaltsreinigung&ort=stuttgart&utm_source=e2e&utm_campaign=early';
    await page.goto(address, { waitUntil: 'commit' });
    const step1 = page.getByRole('heading', { name: 'Um welches Objekt geht es?' });
    const step2 = page.getByRole('heading', { name: 'Welche Leistungen benötigen Sie?' });

    // Der letzte Klick zählt.
    await page.getByRole('button', { name: /Anderes Objekt/ }).click();
    await page.getByRole('button', { name: /Öffentliche Einrichtung/ }).click();
    await expect(step1).toBeVisible();
    await expect(step2).toHaveCount(0);
    await markDocument(page);
    release();

    await expect(step2).toBeVisible();
    await expect(page).toHaveURL(address);
    await expectSameDocument(page);
    await expect(pressed(page)).toHaveText([/Unterhaltsreinigung/]);
    const offerEvents = (await trackedEvents(page)).filter((name) => name.startsWith('Offer'));
    expect(offerEvents).toEqual(['Offer Funnel Start', 'Offer Funnel Step 1', 'Offer Funnel Step 2']);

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
    expect(captured()?.data).toMatchObject({
      objectType: 'Öffentliche Einrichtung',
      services: ['Unterhaltsreinigung'],
      location: 'Raum Stuttgart',
      attribution: { landingPath: '/angebot', utmSource: 'e2e', utmCampaign: 'early' },
    });
    expect(pageErrors).toEqual([]);
  });

  test(`application: a language chosen ${phase} opens step 1 and keeps the address`, async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    const release = await holdScripts(page, `**${scripts}`);
    const address = '/karriere/bewerbung?profile=reinigungskraft-vs';
    await page.goto(address, { waitUntil: 'commit' });

    await page.getByRole('button', { name: /English/ }).click();
    await expect(page.getByRole('heading', { name: 'Wähle deine Sprache' })).toBeVisible();
    await markDocument(page);
    release();

    await expect(page.getByRole('button', { name: /Full-time/ })).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page).toHaveURL(address);
    await expectSameDocument(page);
    expect((await trackedEvents(page)).filter((name) => name.endsWith('CTA Click'))).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
}

test('after an early click the back button returns to step 1 and leaves the form after that', async ({ page }) => {
  await page.goto('/kontakt');
  const release = await holdScripts(page, '**/assets/*.js');
  await page.goto('/angebot?utm_source=e2e', { waitUntil: 'commit' });
  await page.getByRole('button', { name: /Büro & Verwaltung/ }).click();
  release();
  const step1 = page.getByRole('heading', { name: 'Um welches Objekt geht es?' });
  const step2 = page.getByRole('heading', { name: 'Welche Leistungen benötigen Sie?' });
  await expect(step2).toBeVisible();

  await page.goBack();
  await expect(step1).toBeVisible();
  await expect(page).toHaveURL('/angebot?utm_source=e2e');
  await expect(pressed(page)).toHaveText(/Büro & Verwaltung/);
  await page.goForward();
  await expect(step2).toBeVisible();
  await page.goBack();
  await expect(step1).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL('/kontakt');
});

test('an impatient second tap after an early click selects nothing on step 2', async ({ page }) => {
  const release = await holdScripts(page, '**/assets/*.js');
  await page.goto('/angebot', { waitUntil: 'commit' });
  await page.getByRole('button', { name: /Büro & Verwaltung/ }).click();
  // Der zweite Tipp trifft genau in dem Moment ein, in dem Schritt 2 erscheint.
  await page.evaluate(() => {
    const observer = new MutationObserver(() => {
      const service = document.querySelector('[aria-labelledby="offer-step-2"] button[aria-pressed]');
      if (!service) return;
      observer.disconnect();
      service.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }));
      document.documentElement.dataset.secondTap = 'done';
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  });
  release();
  await expect(page.locator('html')).toHaveAttribute('data-second-tap', 'done');
  await afterStepChange(page);
  await expect(pressed(page)).toHaveCount(0);
  await page.getByRole('button', { name: /^Unterhaltsreinigung/ }).click();
  await expect(pressed(page)).toHaveText([/Unterhaltsreinigung/]);
});

test('once loaded, the tiles on step 1 behave like buttons', async ({ page }) => {
  await page.goto('/angebot?utm_source=e2e', { waitUntil: 'networkidle' });
  await markDocument(page);
  const tile = page.getByRole('button', { name: /Büro & Verwaltung/ });
  const step2 = page.getByRole('heading', { name: 'Welche Leistungen benötigen Sie?' });

  const entriesBefore = await page.evaluate(() => window.history.length);

  for (const activate of [() => tile.click(), () => tile.press('Enter'), () => tile.press('Space')]) {
    await activate();
    await expect(step2).toBeVisible();
    await expect(page).toHaveURL('/angebot?utm_source=e2e');
    // Genau ein neuer Eintrag im Verlauf; „Zurück“ und neu wählen ersetzt ihn.
    expect(await page.evaluate(() => window.history.length)).toBe(entriesBefore + 1);
    await page.goBack();
    await expect(tile).toBeVisible();
  }
  await expectSameDocument(page);
  expect((await trackedEvents(page)).filter((name) => name.endsWith('CTA Click'))).toEqual([]);
});
