import { expect, test } from '@playwright/test';
import { trackConsoleErrors } from './helpers';

test.describe('landing page', () => {
  test('loads with brand, hero figure, and working navigation', async ({ page }) => {
    const console = trackConsoleErrors(page);
    await page.goto('/');
    await expect(page).toHaveTitle(/Tai Chi in the Sand/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Slow down');
    // hero figure (animated preview) renders as an image
    await expect(page.getByRole('img', { name: /Commencing Form/ }).first()).toBeVisible();
    // nav links work (scoped to the main navigation — the footer has similar links)
    const mainNav = page.getByRole('navigation', { name: 'Main' });
    await mainNav.getByRole('link', { name: 'Practice', exact: true }).click();
    await expect(page).toHaveURL(/\/learn$/);
    await mainNav.getByRole('link', { name: 'Breathe', exact: true }).click();
    await expect(page).toHaveURL(/\/breathe$/);
    await page.getByRole('link', { name: /Tai Chi in the Sand — home/ }).click();
    await expect(page).toHaveURL(/\/$/);
    await console.expectClean();
  });

  test('shows lesson preview cards that link to lessons', async ({ page }) => {
    const console = trackConsoleErrors(page);
    await page.goto('/');
    const card = page.getByRole('link', { name: /Commencing Form \(Qǐ Shì\)/ }).first();
    await expect(card).toBeVisible();
    await card.click();
    await expect(page).toHaveURL(/\/learn\/commencing-form$/);
    await console.expectClean();
  });

  test('mobile 375px: no horizontal overflow and CTAs visible', async ({ page }) => {
    const console = trackConsoleErrors(page);
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('/');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
    await expect(page.getByRole('link', { name: 'Start practicing' })).toBeVisible();
    await console.expectClean();
  });
});
