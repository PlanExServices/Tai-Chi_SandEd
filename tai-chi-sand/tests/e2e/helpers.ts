import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Collects console errors + page errors and asserts none occurred.
 * `ignore` filters out expected messages (e.g. the intentional 404 response error).
 */
export function trackConsoleErrors(page: Page, ignore?: (msg: string) => boolean) {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text();
      if (!ignore || !ignore(text)) errors.push(text);
    }
  });
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  return {
    async expectClean() {
      expect(errors, `console/page errors: ${JSON.stringify(errors)}`).toEqual([]);
    },
  };
}

/**
 * Wait until React has hydrated the page. Clicks issued before hydration are
 * silently dropped (React's event delegation is not attached yet), which makes
 * fast tests flaky — so interactive steps wait for hydration first.
 * Detected via React's internal `__reactFiber$*` DOM marker.
 */
export async function waitForHydration(page: Page) {
  await page.waitForFunction(
    () => {
      const el = document.querySelector('main') ?? document.body;
      return Object.keys(el).some((k) => k.startsWith('__reactFiber'));
    },
    null,
    { timeout: 15_000 },
  );
}

/** Focus an element with the given role + name via keyboard (Tab loop). */
export async function keyboardFocus(page: Page, role: 'button' | 'link', name: string) {
  await page.keyboard.press('Tab');
  for (let i = 0; i < 40; i += 1) {
    const active = await page.evaluate(() => {
      const el = document.activeElement;
      if (!(el instanceof Element)) return null;
      return {
        role: el.getAttribute('role'),
        label: el.getAttribute('aria-label'),
        text: (el.textContent ?? '').trim(),
        tag: el.tagName,
      };
    });
    if (!active) continue;
    const isRole =
      role === 'button' ? active.role === 'button' || active.tag === 'BUTTON' : active.tag === 'A';
    const matches =
      isRole && (active.label !== null ? active.label.includes(name) : active.text.startsWith(name));
    if (matches) return true;
    await page.keyboard.press('Tab');
  }
  return false;
}
