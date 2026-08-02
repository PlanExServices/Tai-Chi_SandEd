import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { trackConsoleErrors, waitForHydration } from './helpers';

const PAGES = [
  '/',
  '/learn',
  '/learn/commencing-form',
  '/breathe',
  '/about',
  '/privacy',
  '/terms',
  '/does-not-exist',
];

for (const theme of ['light', 'dark'] as const) {
  test.describe(`axe-core scan — ${theme} theme`, () => {
    for (const path of PAGES) {
      test(`${path} has no automated a11y violations`, async ({ page }) => {
        const console = trackConsoleErrors(
          page,
          path === '/does-not-exist' ? (m) => m.includes('404') : undefined,
        );
        await page.goto('/');
        if (theme === 'dark') {
          await waitForHydration(page);
          const toggle = page.getByRole('button', { name: /Theme:/ });
          await toggle.click(); // system → light
          await toggle.click(); // light → dark
          await expect(page.locator('html')).toHaveClass(/dark/);
        } else {
          await expect(page.locator('html')).not.toHaveClass(/dark/);
        }
        await page.goto(path);
        await page.waitForLoadState('networkidle');
        const results = await new AxeBuilder({ page }).analyze();
        expect(
          results.violations,
          `violations on ${path} (${theme}): ${JSON.stringify(
            results.violations.map((v) => ({
              id: v.id,
              impact: v.impact,
              nodes: v.nodes.length,
              help: v.help,
            })),
            null,
            1,
          )}`,
        ).toEqual([]);
        await console.expectClean();
      });
    }
  });
}
