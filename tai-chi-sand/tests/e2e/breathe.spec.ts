import { expect, test } from '@playwright/test';
import { trackConsoleErrors, waitForHydration } from './helpers';

test.describe('breathing companion', () => {
  test('runs a session through phases and completes', async ({ page }) => {
    const console = trackConsoleErrors(page);
    await page.goto('/breathe');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('breathing circle');

    // choose 2 rounds, then begin
    await waitForHydration(page);
    await page.getByRole('button', { name: '2 rounds' }).click();
    await page.getByRole('button', { name: 'Begin' }).click();
    await expect(page.getByText('Breathe in')).toBeVisible();

    // pause and resume
    await page.getByRole('button', { name: 'Pause' }).click();
    await expect(page.getByText('Paused')).toBeVisible();
    await page.getByRole('button', { name: 'Resume' }).click();
    await expect(page.getByText('Breathe in')).toBeVisible();

    // stop cleanly
    await page.getByRole('button', { name: 'Stop' }).click();
    await expect(page.getByText('Ready?')).toBeVisible();
    await console.expectClean();
  });
});
