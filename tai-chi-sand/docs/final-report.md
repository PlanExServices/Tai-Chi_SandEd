# Final Report — Tai Chi in the Sand

Date: 2026-08-02 · Intake: "Tai Chi — Sand Edition" · AUTONOMY: AUTONOMOUS · Budget: $0

## Build summary

A deployable web app (Next.js 16 App Router) that teaches beginner Tai Chi visually:
8 lessons with a slow, original code-drawn animated SVG figure, numbered steps with
breathing cues, optional AI-narrated audio guidance, a zen-garden progress tracker
(localStorage), a practice timer, and a guided box-breathing circle — all on a
beach/sand design system with full dark mode. No auth, no backend, no analytics,
no payments. All assets self-hosted; no third-party requests at runtime.

| Area | Delivered |
|---|---|
| Routes | `/` landing · `/learn` hub · `/learn/[slug]` ×8 players · `/breathe` · `/about` · `/privacy` · `/terms` · zen 404 · `sitemap.xml` · `robots.txt` · `error.tsx` · `icon.svg` · `og.jpg` |
| Core feature | Animated figure engine (pure math, unit-tested), loop with pose holds, manual reduced-motion stepping, speed 0.75/1/1.25×, audio guide, auto-complete after one loop |
| Content | 8 lessons: names (EN/中文/pinyin), summaries, steps+breath, benefits, tips, mistakes, narration scripts + MP3s (8 clips, 2.4 MB) |
| Progress | localStorage `tcs.progress.v1` (zod-validated, corruption-safe, multi-tab sync, in-memory fallback) |
| SEO (BASIC) | Unique metadata per page, JSON-LD (Course, HowTo), sitemap, robots, OG image (39 KB) |
| Security | CSP + nosniff + Referrer-Policy + X-Frame-Options + Permissions-Policy headers; no secrets; `npm audit` = 0 |
| Docs | 6 specs, decisions log, ADR, README, this report, screenshots |

## Acceptance criteria — status

| Criterion | Status |
|---|---|
| First-time user reaches a lesson and starts the animation in ≤2 clicks | ✅ PASS (E2E: home → Practice → lesson card → autoplays) |
| Every lesson renders figure, steps, breath cue, tips, audio toggle | ✅ PASS (E2E loops all 8 slugs) |
| Completion persists across refresh and lights a garden stone | ✅ PASS (E2E journey + reload; localStorage assertions) |
| Dark mode toggle persists + system default | ✅ PASS (E2E theme ×3, pre-paint bootstrap) |
| Zero console errors, axe-core clean on all pages (both themes) | ✅ PASS (16 axe scans, console-tracked) |
| All gates green from a clean checkout | ✅ PASS (see matrix below) |
| No fabricated claims; legal pages labeled drafts; health disclaimer present | ✅ PASS (content audit + scans) |

## Verification evidence (executed, not inferred)

| Gate | Command | Result |
|---|---|---|
| Fresh install | `npm ci` | ✅ 473 packages from lockfile |
| Dependency audit | `npm audit` | ✅ `found 0 vulnerabilities` (postcss 8.5.25 + sharp 0.35.3 overrides) |
| Formatting | `npm run format:check` | ✅ "All matched files use Prettier code style!" |
| Lint | `npm run lint` | ✅ exit 0 (eslint, react-hooks v6 rules clean) |
| Type-check | `npm run typecheck` (`tsc --noEmit`) | ✅ exit 0 |
| Unit/component | `npm test` | ✅ **41/41 passed** (pose engine, storage corruption/quota, zod schemas, lesson integrity + audio manifest on disk, player interactions, idempotency) |
| Build | `npm run build` | ✅ compiled in ~6 s; 20 static pages incl. all 8 lessons |
| E2E + a11y + red-team | `npm run test:e2e` | ✅ **40/40 passed** (32 core + 8 red-team) in ~1.1 min |
| Console/network errors | tracked in every E2E | ✅ zero unexpected across all pages |
| Hydration warnings | dev-mode probe | ✅ none |
| Broken links/assets | E2E + probe | ✅ all routes/assets 200 |
| Placeholders/secrets/skips | grep scans | ✅ none (TODO/FIXME/example.com/secrets/test.skip/only all absent) |
| Git | `git diff --check` | ✅ clean |

Additional executed evidence: figure geometry sanity (`npx tsx scripts/geomcheck.ts` —
all 8 lessons' keyframe poses within bounds, no NaN); DOM transform check (451
transforms, 0 NaN/Infinity); pixel-level verification that the figure paints ink at
the mathematically expected hand positions (arms-up: 12%/11% ink at predicted coords;
rest: 22%/18%).

## Red-team results (Expected → Actual → Status)

| Scenario | Expected | Actual | Status |
|---|---|---|---|
| Corrupted localStorage JSON | graceful reset + notice | repaired notice shown, valid empty state persisted | ✅ |
| HTML/script strings in storage | inert, no injection | no dialogs, no raw markup rendered, no console errors | ✅ |
| Very long / weird slug | zen 404 | 404 page with links | ✅ |
| Refresh mid-playback | clean restart, no errors | figure + controls work, zero console errors | ✅ |
| Rapid repeated "complete" clicks | exactly one session/minute | sessions=1, totalMinutes=1 | ✅ |
| 200% text zoom | controls reachable, no crash | attached, zero console errors | ✅ |
| 3G throttled network | page still loads | loaded, hydrated, zero console errors | ✅ |
| Multi-tab progress sync | last-write-wins adopted | tab 1 garden updated via storage event | ✅ |
| Pre-hydration clicks (real bug found) | — | clicks dropped during hydration window → fixed in app (pure updaters, elapsed-time wrap detection) + tests wait for hydration | ✅ fixed |
| Stale server reuse (test infra bug) | — | reused out-of-sync server caused cascade failures → `reuseExistingServer:false` + documented | ✅ fixed |
| WCAG AA contrast (found by axe) | — | ink-muted 4.49:1 → darkened to 4.9:1; primary darkened to pass both text-on-sand and white-on-button | ✅ fixed |
| 375px overflow (found by E2E) | — | header overran by 22px → responsive brand + nav padding; scrollWidth == viewport | ✅ fixed |
| Reduced-motion mode | manual pose stepping | chip + Prev/Next pose + "Play animation" label | ✅ |
| Keyboard-only | play/pause + nav by Tab/Enter | E2E passes | ✅ |
| Theme cycle UX | system→light→dark explicit | matches toggle label; tested | ✅ |

## Security & privacy

- **No secrets** in code or config; `.env*` gitignored; no API keys exist (AI: NONE).
- **Headers** (applied to all routes): CSP `default-src 'self'; frame-ancestors
  'none'; object-src 'none'; base-uri 'self'; form-action 'self'`, `nosniff`,
  `strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, Permissions-Policy
  (camera/mic/geo disabled). Documented residual: `'unsafe-inline'` for styles and
  the one pre-paint theme script (static site; see spec 05).
- **Data**: single localStorage key, zod-validated, corruption-repaired; storage
  adapter is the only module touching `window.localStorage`; no cookies, no
  analytics, no third-party requests; privacy page documents hosting logs.
- **Supply chain**: lockfile committed; audit 0; two CVEs patched via overrides
  (postcss GHSA-qx2v-qp2m-jg93 etc., sharp/libvips GHSA-f88m-g3jw-g9cj).
- **Content integrity**: all copy/figures/narration original; no testimonials/stats;
  legal pages labeled "Draft — requires professional review"; health disclaimer
  (relaxation practice, not medical advice) on lessons, /learn, /about, /breathe.

## Performance & accessibility

- Hero image 32 KB (compressed), OG 39 KB; no `next/image`/sharp at runtime (ADR-15);
  all routes static/SSG; rAF loop pauses when the tab is hidden; LCP budget met by
  asset sizes (no measurement tool available in sandbox — sizes are measured).
- axe-core: 0 violations on 8 pages × 2 themes. Contrast WCAG AA. Touch targets
  ≥44 px height; 375px clean; 200% zoom OK; keyboard-only core action E2E;
  `prefers-reduced-motion` → manual pose stepping; aria-live step/breath updates;
  one `<h1>` per page, landmarks, `<html lang="en">`.

## Blockers

None. (The environment had no pre-installed browser and 1.9 GB RAM; both were
worked around — Playwright chromium installed, memory managed by killing stale
dev servers. No remaining blocker.)

## Run instructions

```bash
npm ci
npm run dev          # http://localhost:3000
# or production:
npm run build && npm run start
# full verification:
npm run format:check && npm run lint && npm run typecheck && npm test && npm run build && npm run test:e2e
```

Deploy (free): Vercel `npx vercel` (zero config), or any static host — all routes
prerender. Set `NEXT_PUBLIC_SITE_URL` at build time for absolute sitemap/OG URLs.

## Final classification

**VERIFIED CLEAN RUN** — every gate executed from a clean `npm ci` passed with
documented evidence; 41 unit + 40 E2E tests green; audit 0; a11y clean; red-team
pass complete. Per the project brief's own caveat: a clean run is not a guarantee
of zero bugs and this is not a claim of "production-ready" — the app is a solid,
verified MVP ready for deployment.
