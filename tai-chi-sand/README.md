# Tai Chi in the Sand

> Slow down. Breathe. Move like water.

A free, calm web app that teaches beginner Tai Chi moves **visually**: a slow,
stylized animated figure demonstrates each move, numbered steps and breathing cues
walk you through it, and optional pre-recorded audio narration guides you while you
practice. Set on a beach at golden hour — no account, no tracking, no rush.

**Brand:** Tai Chi — In the Sand · **Platform:** Web (deployable) · **Budget:** $0

## What's inside

- **8 beginner lessons** (Yang-style-inspired short-form moves, ordered from calm to
  a little more alive), each with:
  - An original code-drawn animated figure (SVG) that loops the move slowly,
    pausing at every key pose (the "video clips" requirement, delivered with $0
    budget — see `docs/decisions.md`).
  - Numbered steps with a breathing cue per step, tips, and common mistakes.
  - Optional audio narration (`/audio/*.mp3`, AI-narrated from committed scripts).
- **Zen garden progress**: each completed lesson lights a stone; practice minutes and
  sessions are tracked — all stored **only in your browser** (localStorage).
- **Practice timer** (3/5/10 min) and a guided **box-breathing circle**.
- **Full dark mode** (system/light/dark), reduced-motion support (manual pose
  stepping), keyboard-only usable, WCAG AA contrast.
- **Basic SEO**: per-page metadata, sitemap.xml, robots.txt, Open Graph image,
  JSON-LD (Course + HowTo).
- **No backend, no auth, no payments, no analytics, no cookies, no third-party
  requests.** Privacy is the design.

## Quick start

```bash
npm ci
npm run dev            # http://localhost:3000 (Turbopack)
```

Production:

```bash
npm run build
npm run start          # http://localhost:3000
```

Optional: set `NEXT_PUBLIC_SITE_URL` at build time for absolute URLs in the sitemap
and Open Graph metadata (defaults to `http://localhost:3000`).

## Verification (all from a clean checkout)

```bash
npm ci
npm run format:check
npm run lint
npm run typecheck
npm test               # 41 unit/component tests (Vitest)
npm run build
npm run test:e2e       # 40 end-to-end tests (Playwright, incl. axe-core a11y + red-team)
npm audit              # 0 vulnerabilities (postcss/sharp pinned via overrides)
```

See `docs/final-report.md` for the verification evidence matrix and classification.

## Deployment ($0)

- **Vercel (free tier):** `npx vercel` — zero config; security headers ship via
  `next.config.ts`.
- **Any static host:** the app is fully prerendered; `next build` produces static
  HTML + assets (all routes are `○ Static` or `● SSG`).

## Project structure

```
app/            Routes, metadata, SEO files
components/     UI, layout, figure renderer, player, breathe, practice
lib/domain/     Typed lesson content (pure data)
lib/pose/       Pose interpolation engine (pure math) + rAF timeline hook
lib/validation/ zod schemas (storage + lesson boundaries)
lib/persistence/ localStorage adapter (corruption-safe)
lib/state/      Progress + theme providers
tests/unit      Vitest unit/component tests
tests/e2e       Playwright E2E + a11y + red-team
docs/           Specs, decisions (ADR), final report
scripts/        Geometry sanity checker for the figure
```

## Content & health note

All instructional text, figures, and narration are original to this project. The
moves are simplified, stylized demonstrations for slow, mindful movement — a
relaxation practice, **not** a substitute for instruction from a certified Tai Chi
teacher and not medical advice. Move at your own pace; stop if anything hurts.

## License / legal

Personal, non-commercial use. Legal pages (`/privacy`, `/terms`) are drafts and
require professional review before commercial use. No personal data is collected.
