# 03 — Technical Architecture

## Stack (current stable, verified 2026-08-02)

| Layer         | Choice                                 | Version                  | Why                                                             |
| ------------- | -------------------------------------- | ------------------------ | --------------------------------------------------------------- |
| Framework     | Next.js (App Router)                   | 16.2.12                  | Official CLI scaffold; static-friendly; metadata/SEO built-in   |
| UI runtime    | React                                  | 19.2.x                   | Ships with Next                                                 |
| Styling       | Tailwind CSS                           | 4.3.x                    | Official Next default; token system via CSS variables           |
| Language      | TypeScript                             | 5.x (pinned by template) | Strict typing at boundaries                                     |
| Validation    | zod                                    | 4.4.x                    | Storage + lesson schema validation at boundaries                |
| Unit tests    | Vitest                                 | 4.1.x                    | Fast, TS-native, jsdom for components                           |
| E2E/a11y      | Playwright                             | 1.62.x                   | Chromium headless; axe-core via @axe-core/playwright            |
| Formatting    | Prettier + prettier-plugin-tailwindcss | latest                   | Consistent style; `format:check` in CI                          |
| Dep hardening | npm overrides                          | —                        | postcss → 8.5.25, sharp → 0.35.3 (CVE patches; `npm audit` = 0) |

Versions recorded from `package-lock.json` at build time; see docs/adr.md.

## Architecture policy

Smallest architecture that satisfies the intake: **no server-side data store** (localStorage
only), **no AI** (AI: NONE), **no payments/auth**, **no PWA** (not requested), **no
analytics** (not requested). The Next server is only used for static generation, metadata,
and security headers — the app is fully static-routable.

## Layers (separation of concerns)

```
app/                    Presentation (routes, metadata, page composition)
components/             Presentation (UI + figure rendering)
lib/domain/             Domain: types + lesson content (pure data)
lib/pose/               Domain: pose math/interpolation (pure functions)
lib/validation/         Boundary validation (zod schemas)
lib/persistence/        localStorage adapter (safe read/write, corruption-safe)
lib/state/              Application state (React context: progress, settings, theme)
public/audio|images/    Static assets (narration, hero, OG)
```

Rules: components never touch localStorage directly; persistence layer is the only module
that touches `window.localStorage`; all reads of external data validate with zod; no
`any` in authored code (`unknown` at boundaries, narrow with validation).

## Key flows

1. **Theme**: `ThemeProvider` (context) → inline head script (pre-paint) → `document.documentElement.classList` → persisted in storage.
2. **Progress**: `ProgressProvider` reads validated storage on mount → context of `{completedLessons, totalMinutes, sessions, lastPracticed}` → actions `markComplete`, `addMinutes` → writes back through storage adapter.
3. **Lesson player**: `usePoseTimeline(lesson)` drives `TaiChiFigure` via rAF; ticker
   shows current step; `markComplete` on finish; optional `<audio>` narration.
4. **Figure engine** (`lib/pose`): keyframes → angle interpolation (easeInOutSine) →
   SVG joint transforms. Pure, unit-tested, deterministic (frozen timestamps in tests).

## Error handling strategy

- Storage read fails (corrupt JSON / wrong shape): catch → validate → fall back to
  defaults → persist repaired state. Never throw to the UI.
- Storage write fails (quota / disabled): in-memory fallback + one-time notice.
- Audio fails: toggle shows unavailable state; lesson still fully usable.
- Unknown lesson slug: `notFound()` → zen 404 page.
- Unexpected render errors: root `error.tsx` boundary with reload CTA.

## Performance budget (targets, measured in verification)

- LCP < 2.5s on 4G for landing (hero is a compressed JPEG ≤ 120 KB, `fetchpriority=high`).
- Zero layout shift: explicit `width/height` on all media; figure uses fixed viewBox.
- JS: lean — no heavy runtime deps (zod used at module scope for small schemas only;
  the animation engine is hand-written).
- Figure rendering: single SVG, transforms only (compositor-friendly); rAF loop paused
  when tab hidden (`visibilitychange`).

## Deployment (DEPLOYABLE_WEB, $0)

Primary: Vercel free tier (`vercel deploy`; zero config). Alternative: static export via
`next build && npx serve out` — all routes are prerenderable (no dynamic server data).
Documented in README. Security headers shipped in `next.config.ts` (see 05-security).

## Scripts (final)

```
npm run dev            next dev --turbopack
npm run build          next build
npm run start          next start
npm run lint           eslint
npm run typecheck      tsc --noEmit
npm run format         prettier --write .
npm run format:check   prettier --check .
npm test               vitest run
npm run test:e2e       playwright test
npm run e2e:report     playwright show-report
```
