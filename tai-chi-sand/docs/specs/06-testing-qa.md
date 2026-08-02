# 06 — Testing & QA

## Strategy

- **Unit (Vitest + jsdom)**: pose interpolation (pure math, deterministic), storage
  adapter (corrupt JSON, wrong shape, quota errors, disabled storage), zod schemas,
  lesson data integrity (every slug unique, every keyframe pose valid, steps numbered,
  audio paths exist in manifest).
- **Component (Vitest + jsdom + Testing Library)**: figure renders with accessible
  label; player pause/resume; step ticker updates; mark-complete writes through context;
  theme toggle toggles class + persists.
- **E2E (Playwright, chromium headless)**: landing → hub → lesson → play → complete →
  stone lights → refresh persists; dark mode persists; 404 for bad slug; breathing flow;
  console-error-free on every page; axe-core scan (per page, both themes); 375px
  viewport sanity; keyboard-only lesson flow; `prefers-reduced-motion` static mode.
- **Manual/visual loop**: screenshot each page (light+dark) with Playwright; the
  animated figure is visually inspected frame-by-frame and tuned (this is the
  "repair loop" for the core feature).

## Gates (all must pass from clean checkout)

```
npm ci
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e        (starts prod server on :3000)
npm audit               (0 vulnerabilities)
git diff --check        (clean)
```

## Verification matrix (final report)

See docs/final-report template — includes: clean run, console/network error scan,
hydration warning scan, broken-link scan, a11y pass, dark mode persist, mobile 375px,
keyboard-only, OG image 200, sitemap/robots reachable, no placeholders/secrets, audit
clean, git diff clean.

## Red-team pass (after green)

| Area              | Tests                                                                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Input edge cases  | empty/corrupt storage, non-JSON storage, wrong-shape storage, rapid repeated "complete" clicks, very long lesson slug (404), HTML/script strings in storage (must render inert) |
| Network/service   | offline (no audio asset → toggle disabled gracefully), slow throttled network, missing asset (404 → no crash), disabled localStorage (in-memory fallback)                       |
| State/persistence | refresh mid-playback (returns to paused initial state), back/forward across player, multiple tabs (last-write-wins documented), corrupted storage at startup                    |
| Viewport/a11y     | 375px, 200% zoom, touch targets ≥44px, keyboard-only core action, reduced motion, both themes, axe-core                                                                         |
| SEO               | unknown slug → 404, sitemap.xml/robots.txt 200, OG image 200                                                                                                                    |

Defects recorded as: reproduction → root cause → fix → test → re-verify.
