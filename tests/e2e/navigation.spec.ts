import { expect, test } from '@playwright/test';

test.describe('large touch screens', () => {
  test.use({ hasTouch: true, viewport: { width: 1180, height: 820 } });

  test('the main menu opens by touch, stays open and closes with a tap beside it', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    for (const name of ['Leistungen', 'Branchen', 'Unternehmen']) {
      await page.getByRole('button', { name: `${name}: Untermenü öffnen` }).tap();
      await page.waitForTimeout(400);
      await expect(page.getByRole('button', { name: `${name}: Untermenü schließen` })).toHaveAttribute('aria-expanded', 'true');
      await page.touchscreen.tap(20, 700);
      await expect(page.getByRole('button', { name: `${name}: Untermenü öffnen` })).toBeVisible();
    }
  });
});

test('the main menu still opens on mouse over and closes with escape', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await page.getByRole('banner').getByRole('link', { name: 'Leistungen', exact: true }).hover();
  await expect(page.getByRole('button', { name: 'Leistungen: Untermenü schließen' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Leistungen: Untermenü öffnen' })).toBeVisible();
});

test('the logo band runs again right after resuming and stays paused on the next page', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/leistungen/unterhaltsreinigung');
  const state = () => page.locator('.marquee-row').first().evaluate((row) => getComputedStyle(row).animationPlayState);
  await page.getByRole('button', { name: 'Logoband anhalten' }).click();
  expect(await state()).toBe('paused');
  await page.getByRole('button', { name: 'Logoband weiterlaufen lassen' }).click();
  expect(await state()).toBe('running');

  await page.getByRole('button', { name: 'Logoband anhalten' }).click();
  await page.getByRole('banner').getByRole('link', { name: /AHAD/ }).first().click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('button', { name: 'Logoband weiterlaufen lassen' })).toBeVisible();
});

test('the back button returns to the reading position', async ({ page }) => {
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const link = page.locator('main').getByRole('link', { name: /Medizintechnik/ }).last();
    await link.scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    const before = await page.evaluate(() => window.scrollY);
    expect(before).toBeGreaterThan(400);
    await link.click();
    await expect(page).toHaveURL(/medizintechnik/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await expect.poll(() => page.evaluate((y) => Math.abs(window.scrollY - y), before)).toBeLessThan(5);
  }
});

test('the reading position also survives a reload and a repeated jump to the same section', async ({ page }) => {
  const y = () => page.evaluate(() => Math.round(window.scrollY));
  const leaveAndReturn = async () => {
    await page.locator('footer a[href="/referenzen"]').first().evaluate((link: HTMLAnchorElement) => link.click());
    await expect(page).toHaveURL(/referenzen$/);
    await expect.poll(y).toBe(0);
    await page.goBack();
  };
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/leistungen/baureinigung');
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => window.scrollTo({ top: 1800, behavior: 'instant' }));
  await page.waitForTimeout(200);
  await page.reload();
  await page.waitForLoadState('networkidle');
  await expect.poll(y).toBeGreaterThan(1500);
  const reloaded = await y();
  await leaveAndReturn();
  await expect.poll(async () => Math.abs((await y()) - reloaded)).toBeLessThan(5);

  await page.goto('/fachwissen/raeum-und-streupflicht-unternehmen');
  await page.waitForLoadState('networkidle');
  const jump = page.getByRole('navigation', { name: 'Inhaltsübersicht' }).getByRole('link').nth(1);
  await jump.click();
  await page.waitForTimeout(700);
  await jump.evaluate((link: HTMLAnchorElement) => link.click());
  await page.waitForTimeout(700);
  await page.evaluate(() => window.scrollBy({ top: 900, behavior: 'instant' }));
  await page.waitForTimeout(200);
  const readOn = await y();
  await leaveAndReturn();
  await expect.poll(async () => Math.abs((await y()) - readOn)).toBeLessThan(5);
});

test('only one filled request button is in view: the header steps back while the page shows its own', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  const header = page.getByRole('banner').getByRole('link', { name: 'Besichtigung anfragen' });
  const background = () => header.evaluate((link) => getComputedStyle(link).backgroundColor);
  const NONE = 'rgba(0, 0, 0, 0)';
  await page.goto('/leistungen/baureinigung');
  await expect.poll(background).toBe(NONE);
  const width = (await header.boundingBox())?.width;
  await page.evaluate(() => window.scrollTo({ top: 1500, behavior: 'instant' }));
  await expect.poll(background).not.toBe(NONE);
  // Der Wechsel darf die Kopfzeile nicht verschieben.
  expect((await header.boundingBox())?.width).toBe(width);
  await page.locator('[data-main-cta="end"]').evaluate((end) => end.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect.poll(background).toBe(NONE);
  // Ohne eigenen Hauptknopf oben auf der Seite bleibt der in der Kopfzeile gefüllt.
  await page.goto('/leistungen');
  await expect.poll(background).not.toBe(NONE);
  // Auch nach einem Seitenwechsel per Klick zählt der Knopf der neuen Seite.
  await page.getByRole('main').getByRole('link', { name: /Baureinigung/ }).first().click();
  await expect(page).toHaveURL(/\/leistungen\/baureinigung$/);
  await expect.poll(background).toBe(NONE);
});

test('on a phone the fixed bar steps aside where the closing band shows the same buttons', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/leistungen/baureinigung');
  await page.waitForLoadState('networkidle');
  const bar = page.locator('[data-page-action="mobile-sticky-cta"]');
  await page.evaluate(() => window.scrollTo({ top: 1500, behavior: 'instant' }));
  await expect(bar).toBeVisible();
  await page.locator('[data-main-cta="end"]').evaluate((band) => band.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(bar).toHaveCount(0);
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await expect(bar).toBeVisible();
});

test('applicants are offered the application, not a site visit', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/karriere');
  const banner = page.getByRole('banner');
  await expect(banner.getByRole('link', { name: 'Bewerben' })).toHaveAttribute('href', /\/karriere\/bewerbung$/);
  await expect(banner.getByRole('link', { name: 'Besichtigung anfragen' })).toHaveCount(0);
});

test('a slow page change shows that the click has arrived', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  let release = () => {};
  const released = new Promise<void>((resolve) => { release = resolve; });
  await page.route('**/assets/Referenzen-*.js', async (route) => {
    await released;
    await route.continue();
  });
  const notice = page.getByRole('status').filter({ hasText: 'Seite wird geladen' });
  await expect(notice).toHaveCount(0);
  await page.getByRole('banner').getByRole('link', { name: 'Referenzen' }).click();
  await expect(notice).toHaveCount(1);
  release();
  await expect(page.locator('main h1')).toHaveText(/Auftraggeber/);
  await expect(notice).toHaveCount(0);
});

test('jumps within a page land at their section, also after going back and forth', async ({ page }) => {
  await page.goto('/fachwissen/was-kostet-gebaeudereinigung-stundensatz-preise');
  await page.waitForLoadState('networkidle');
  const links = page.getByRole('navigation', { name: 'Inhaltsübersicht' }).getByRole('link');
  const jump = async (index: number) => {
    const target = (await links.nth(index).getAttribute('href'))!;
    await links.nth(index).click();
    await expect
      .poll(() => page.locator(target).evaluate((element) => Math.round(element.getBoundingClientRect().top)))
      .toBeLessThan(120);
    // Weiterlesen: Diese Stelle darf beim nächsten Sprung nicht wieder auftauchen.
    await page.evaluate(() => window.scrollBy({ top: 400, behavior: 'instant' }));
    await page.waitForTimeout(150);
    return page.evaluate(() => window.scrollY);
  };
  const first = await jump(2);
  await jump(3);
  await jump(2);
  await page.goBack();
  await page.goBack();
  await expect.poll(() => page.evaluate((y) => Math.abs(window.scrollY - y), first)).toBeLessThan(5);
});
