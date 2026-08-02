# Tai Chi in the Sand — project guide for agents

Stack: **Next.js 16.2.12 (App Router) · React 19 · TypeScript · Tailwind 4 · zod 4 ·
Vitest 4 · Playwright 1.62**. See `docs/adr.md` for pinned versions & reasons.

## Commands

- `npm run dev` / `npm run build` / `npm run start`
- `npm run lint` (eslint) · `npm run typecheck` (tsc --noEmit) · `npm test` (vitest) ·
  `npm run test:e2e` (Playwright, starts prod server on :3100) ·
  `npm run format` / `npm run format:check` (prettier)

## Architecture rules (non-negotiable)

- **Layering**: `app/` (routes) → `components/` (presentation) → `lib/domain`
  (typed lesson data), `lib/pose` (pure math), `lib/validation` (zod), `lib/persistence`
  (the ONLY module touching localStorage), `lib/state` (contexts).
- No `any` in authored code — use `unknown` at boundaries and narrow with zod.
- No new runtime dependencies without an ADR entry. Budget is $0; no paid services.
- All lesson content lives in `lib/domain/lessons.ts`; narration scripts are committed
  there and the MP3s in `public/audio/` must match (see `AUDIO_MANIFEST` test).
- The figure is code-drawn SVG (`components/figure/FigureSvg.tsx`); pose math is in
  `lib/pose/poseEngine.ts` — change poses as data, run `npx tsx scripts/geomcheck.ts`.

## Known pitfalls (learned the hard way)

- **Never put side effects inside setState updaters** (React may double-invoke them).
  The rAF loop in `lib/pose/usePoseTimeline.ts` keeps the clock in a ref and fires
  `onWrap` from the tick, not the updater. Wrap detection uses elapsed-time crossing.
- **Don't bind a test variable named `console`** — it shadows the global.
- E2E clicks issued during hydration are dropped: call `waitForHydration(page)` from
  `tests/e2e/helpers.ts` before interacting, or use an `expect(...).toPass()` retry.
- Playwright's `getByRole` name matching is case-insensitive substring; scope nav
  queries (`getByRole('navigation', {name:'Main'})`) to avoid footer duplicates.
- Keep a port 3100 server from being reused: `reuseExistingServer: false`; kill
  stale `next-server` processes before e2e runs.
- React hooks lint (react-hooks v6) forbids setState-in-effect: use
  `useSyncExternalStore` for media queries (`lib/hooks/useMediaQuery.ts`) and document
  the two legitimate storage-sync exceptions in `lib/state/progress.tsx`.
