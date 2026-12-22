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
