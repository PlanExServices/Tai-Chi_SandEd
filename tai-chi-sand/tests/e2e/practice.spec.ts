import { expect, test } from '@playwright/test';
import { trackConsoleErrors, waitForHydration } from './helpers';

test.describe('core practice journey', () => {
  test('complete a lesson end-to-end and persist the zen garden stone', async ({ page }) => {
    const consoleTracker = trackConsoleErrors(page);
    await page.goto('/learn');

    // Fresh state: garden shows 0 stones lit.
    await expect(page.getByText('No stones lit yet')).toBeVisible();

    // Open the first lesson directly.
    await page.goto('/learn/commencing-form');

    // Figure + steps + controls are present.
    await expect(page.getByRole('img', { name: /Commencing Form/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Follow along' })).toBeVisible();

    // Clicks before hydration are dropped, so wait for React to attach first.
    await waitForHydration(page);
    // Clicks issued during the last milliseconds of hydration can be dropped, so
    // retry until the completion actually registers.
    await expect(async () => {
      const markBtn = page.getByRole('button', { name: 'Mark complete' });
      if (await markBtn.isVisible().catch(() => false)) {
        await markBtn.click({ timeout: 1500 }).catch(() => {});
      }
      await expect(page.getByText('Stone lit ✦')).toBeVisible({ timeout: 1500 });
    }).toPass({ timeout: 20_000 });

    // localStorage was written.
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('tcs.progress.v1') ?? 'null'));
    expect(stored.completedLessons).toContain('commencing-form');
    expect(stored.totalMinutes).toBe(1);
    expect(stored.sessions).toBe(1);

    // The demonstration controls still work after completion.
    await expect(page.getByRole('button', { name: 'Pause demonstration' })).toBeVisible();

    // Reload: completion persists (bootstrap + provider both read storage).
    await page.reload();
    await expect(page.getByText('Stone lit ✦')).toBeVisible();

    // Back on the hub, the stone is lit and the garden reflects it.
    await page.getByRole('link', { name: 'All lessons' }).click();
    await expect(page.getByText('1 of 8 stones lit')).toBeVisible();
    await expect(page.getByRole('link', { name: /Commencing Form — completed/ })).toBeVisible();
    await consoleTracker.expectClean();
  });

  test('practice timer: select, start, run, and cancel', async ({ page }) => {
    const consoleTracker = trackConsoleErrors(page);
    await page.goto('/learn');
    await page.getByRole('button', { name: '3 min' }).click();
    await page.getByRole('button', { name: 'Start', exact: true }).click();
    await expect(page.getByText('Breathing is allowed. Rush is not.')).toBeVisible();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByText('—', { exact: true })).toBeVisible();
    await consoleTracker.expectClean();
  });
});
