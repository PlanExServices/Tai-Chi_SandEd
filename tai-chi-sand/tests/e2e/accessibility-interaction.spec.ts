import { expect, test } from '@playwright/test';
import { keyboardFocus, trackConsoleErrors, waitForHydration } from './helpers';

test.describe('keyboard-only interaction', () => {
  test('play/pause can be toggled entirely from the keyboard', async ({ page }) => {
    const console = trackConsoleErrors(page);
    await page.goto('/learn/commencing-form');
    await waitForHydration(page);
    const focused = await keyboardFocus(page, 'button', 'Pause demonstration');
    expect(focused).toBe(true);
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: 'Play demonstration' })).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: 'Pause demonstration' })).toBeVisible();
    await console.expectClean();
  });

  test('lesson navigation works with keyboard only', async ({ page }) => {
    const console = trackConsoleErrors(page);
    await page.goto('/learn');
    await waitForHydration(page);
    const focused = await keyboardFocus(page, 'link', 'Commencing Form');
    expect(focused).toBe(true);
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/learn\/commencing-form$/);
    await console.expectClean();
  });
});

test.describe('prefers-reduced-motion', () => {
  test('lesson player offers manual pose stepping instead of auto-animation', async ({ page }) => {
    const console = trackConsoleErrors(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/learn/commencing-form');
    await waitForHydration(page);
    await expect(page.getByText('Reduced motion — step through poses manually')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Play animation' })).toBeVisible();
    const next = page.getByRole('button', { name: 'Next pose' });
    await expect(next).toBeVisible();
    await next.click();
    await expect(page.getByRole('button', { name: 'Previous pose' })).toBeVisible();
    await console.expectClean();
  });
});
