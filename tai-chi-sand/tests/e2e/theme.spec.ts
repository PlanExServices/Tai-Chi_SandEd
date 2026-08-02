import { expect, test } from '@playwright/test';
import { trackConsoleErrors, waitForHydration } from './helpers';

test.describe('dark mode', () => {
  test('toggle cycles to dark, persists across reload, and back to system', async ({ page }) => {
    const console = trackConsoleErrors(page);
    await page.goto('/');
    // default: system (light in this environment) → no dark class
    await expect(page.locator('html')).not.toHaveClass(/dark/);

    await waitForHydration(page);
    const toggle = page.getByRole('button', { name: /Theme:/ });
    await toggle.click(); // system → light (effective stays light in a light environment)
    await expect(page.locator('html')).not.toHaveClass(/dark/);
    await toggle.click(); // light → dark
    await expect(page.locator('html')).toHaveClass(/dark/);

    await page.reload();
    await expect(page.locator('html')).toHaveClass(/dark/); // persisted via bootstrap + provider

    await page.getByRole('button', { name: /Theme:/ }).click(); // dark → system
    await expect(page.locator('html')).not.toHaveClass(/dark/);
    await console.expectClean();
  });

  test('dark mode is respected throughout a lesson page', async ({ page }) => {
    const console = trackConsoleErrors(page);
    await page.goto('/learn/commencing-form');
    await waitForHydration(page);
    const toggle = page.getByRole('button', { name: /Theme:/ });
    await toggle.click();
    await toggle.click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await expect(page.getByRole('img', { name: /Commencing Form/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Follow along' })).toBeVisible();
    await console.expectClean();
  });

  test('prefers-color-scheme dark sets dark by default', async ({ page }) => {
    const console = trackConsoleErrors(page);
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    await expect(page.locator('html')).toHaveClass(/dark/);
    await console.expectClean();
  });
});
