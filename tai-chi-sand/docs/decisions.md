# Decisions Log — Tai Chi in the Sand

Every assumption and locked decision, recorded per the intake's AUTONOMOUS mode.

## Assumptions (from intake fields that were ambiguous or absent)

| #   | Intake field                                                                       | Resolution                                                                                                                                                                                                                                                               |
| --- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A1  | `BRAND_COLORS: "Primary: agent"`                                                   | "agent" is not a color. Defined a full sand/zen palette (see D3). Primary = warm dune `#B07D4F` (light) / `#D9A96E` (dark), accent = sea teal.                                                                                                                           |
| A2  | `CORE_FEATURES: "video clips"`                                                     | $0 budget + no licensed footage → replaced with **original animated SVG figures + step cards + optional AI-narrated audio** (audio = "audio instructions optional" from CORE_ACTION). Documented in specs; figures are original code-drawn art, not copied choreography. |
| A3  | `FEEDBACK`, `PWA_OFFLINE`, `ANALYTICS`, `COMPARISON_PAGES`, `I18N` — not in intake | Defaulted to NO / NONE (smallest architecture). No PWA, no analytics, no comparison pages, no i18n framework (Chinese move names are content, not UI i18n).                                                                                                              |
| A4  | `DATABASE: LOCAL`                                                                  | localStorage single key, versioned + zod-validated; in-memory fallback.                                                                                                                                                                                                  |
| A5  | `AI: NONE`                                                                         | No live AI. Narration audio is pre-generated voiceover (static MP3s) — reproducible from committed scripts.                                                                                                                                                              |
| A6  | `SEO: BASIC`                                                                       | Unique metadata, sitemap.xml, robots.txt, OG image, JSON-LD (Course/HowTo), zen 404. No comparison pages (not in intake).                                                                                                                                                |
| A7  | `DISTRIBUTION: DEPLOYABLE_WEB`, $0                                                 | Next.js standard build (Vercel free tier primary; static export documented as alternative).                                                                                                                                                                              |
| A8  | Learn-from-zero users                                                              | All 8 lessons are beginner-ordered; lesson content includes posture/breath fundamentals in lesson 1.                                                                                                                                                                     |
| A9  | Dark mode default                                                                  | Defaults to system preference; toggle Light/Dark/System; persists.                                                                                                                                                                                                       |
| A10 | Health framing                                                                     | Content is relaxation practice with visible disclaimer — not medical advice.                                                                                                                                                                                             |

## Locked decisions

### D1 — Stack (verified current stable, 2026-08-02)

Next.js 16.2.12 (App Router) + React 19 + TypeScript + Tailwind 4 + zod 4 + Vitest 4 +
Playwright 1.62 + Prettier. See docs/adr.md for versions + reasons.

### D2 — CVE remediation

`npm audit` initially reported 3 high (postcss ≤8.5.17 via next's pinned 8.4.31; sharp
<0.35.0 inherited libvips CVEs). Applied **npm overrides**: postcss 8.5.25, sharp 0.35.3.
Build + runtime verified after override; audit = 0. `audit fix --force` was rejected
(it would downgrade next to 9.x).

### D3 — Brand & design tokens

Brand: **"Tai Chi — In the Sand"**. Palette "day tide" (light) / "night tide" (dark) —
full token table in docs/specs/02-ux-design-spec.md. Fonts: system serif (Georgia) for
display, system-ui for body — zero network cost, consistent offline.

### D4 — Figure engine (replaces video)

Custom, dependency-free skeletal SVG figure: joint-angle keyframes per move,
easeInOutSine interpolation, rAF loop, pause-on-pose breath beats, weight-shift
footprints, reduced-motion static mode. Pose math is pure (unit-tested). This is the
CORE_ACTION delivery mechanism.

### D5 — Lesson set

8 moves (Yang-style-inspired beginner set), typed as data (lib/domain/lessons.ts):
commencing-form, parting-wild-horses-mane, white-crane-spreads-wings,
brush-knee-twist-step, wave-hands-like-clouds, single-whip, golden-rooster-stands,
closing-form.

### D6 — Audio narration

AI-generated calm narration per lesson (committed MP3s under public/audio/, generated
via speech tool from committed scripts). Optional in player; graceful failure.

### D7 — Persistence shape

Key `tcs.progress.v1`; schema in lib/validation/schemas.ts; corrupted data → validated
reset; disabled storage → in-memory; multi-tab = last-write-wins (documented).

### D8 — Security headers

Shipped via next.config.ts (CSP etc., see spec 05). CSP tolerates 'unsafe-inline'
style + one inline theme script for a static site; documented residual risk.

### D9 — No external runtime requests

No CDN fonts/scripts/analytics; all assets self-hosted. Offline-capable except audio
assets being local files anyway.

## Open items / future (out of scope now)

- Optional: real instructor video library (needs licensing budget).
- Optional: i18n, PWA offline, analytics, comparison pages.
