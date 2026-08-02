import { expect, test } from '@playwright/test';
import { trackConsoleErrors } from './helpers';

test.describe('lesson pages', () => {
  test('all 8 lessons render with steps, audio toggle, and structured data', async ({ page }) => {
    const console = trackConsoleErrors(page);
    const slugs = [
      'commencing-form',
      'parting-wild-horses-mane',
      'white-crane-spreads-wings',
      'brush-knee-twist-step',
      'wave-hands-like-clouds',
      'single-whip',
      'golden-rooster-stands',
      'closing-form',
    ];
    for (const slug of slugs) {
      await page.goto(`/learn/${slug}`);
      await expect(page.getByRole('heading', { level: 1 })).not.toBeEmpty();
      await expect(page.getByRole('button', { name: /audio guide/i })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Follow along' })).toBeVisible();
      const howTo = await page.locator('script[type="application/ld+json"]').first().textContent();
      expect(howTo).toContain('HowTo');
    }
    await console.expectClean();
  });

  test('unknown lesson slug returns the zen 404', async ({ page }) => {
    // A 404 response is expected here; filter that one resource error out.
    const console = trackConsoleErrors(page, (msg) => msg.includes('404'));
    await page.goto('/learn/not-a-real-move');
    await expect(page.getByText('This page drifted out with the tide')).toBeVisible();
    await page.getByRole('link', { name: 'Back to practice' }).click();
    await expect(page).toHaveURL(/\/learn$/);
    await console.expectClean();
  });

  test('SEO surfaces: sitemap, robots, and og image are reachable', async ({ request }) => {
    const sitemap = await request.get('/sitemap.xml');
    expect(sitemap.status()).toBe(200);
    expect((await sitemap.text()).includes('/learn/commencing-form')).toBe(true);
    const robots = await request.get('/robots.txt');
    expect(robots.status()).toBe(200);
    const og = await request.get('/og.jpg');
    expect(og.status()).toBe(200);
    expect(og.headers()['content-type']).toContain('image/jpeg');
  });

  test('security headers are present on pages', async ({ request }) => {
    const res = await request.get('/');
    const csp = res.headers()['content-security-policy'] ?? '';
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(res.headers()['x-content-type-options']).toBe('nosniff');
    expect(res.headers()['referrer-policy']).toContain('strict-origin');
    expect(res.headers()['permissions-policy']).toContain('camera=()');
    expect(res.headers()['x-powered-by']).toBeUndefined();
  });
});
