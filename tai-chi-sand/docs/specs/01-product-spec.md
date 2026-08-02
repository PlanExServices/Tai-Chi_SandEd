# 01 — Product Specification

| Field                   | Value                                                                                                                                               |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Project                 | Tai Chi — Sand Edition ("Tai Chi in the Sand")                                                                                                      |
| One-liner               | A calm web app that teaches beginner Tai Chi moves visually, with optional audio guidance, set on a beach at golden hour.                           |
| Core user               | People who want to relax, unwind, and relieve stress.                                                                                               |
| Core problem            | "I don't know how to do Tai Chi."                                                                                                                   |
| Core action             | Watch a slow, animated demonstration of a move, read/follow step-by-step instructions, and optionally listen to audio instruction while practicing. |
| Core result             | The user can watch and follow along to learn new Tai Chi moves at their own pace.                                                                   |
| Platform / distribution | Web, deployable (static-friendly Next.js app; deployable to any Node host or static CDN).                                                           |
| Budget                  | $0. No paid APIs, no licensed footage, no external analytics.                                                                                       |

## Vision

A quiet corner of the web that teaches the _feeling_ of Tai Chi: slow weight shifts,
breathing, and graceful arm circles — without requiring a video library, an account, or a
subscription. The brand is "Tai Chi in the Sand": footprints in wet sand, tide coming in,
the body moving like water.

## Non-negotiable scope (MVP)

1. **Lesson library** — 8 beginner Yang-style-inspired moves, each with:
   - A slow looping animated figure (SVG, drawn in-app) demonstrating the move.
   - 3–6 numbered steps with short instructions and a breathing cue.
   - A "watch" loop plus a "follow along" mode (figure + step ticker).
   - Optional pre-recorded audio narration (generated voiceover, included as static files).
2. **Practice hub** — list of lessons, per-lesson completion, and a "zen garden"
   progress display (stones light up as you complete lessons).
3. **Breathing companion** — a simple guided breathing exercise (box breath) with an
   animated circle, no account required.
4. **Local persistence only** — progress and settings stored in `localStorage`
   (DATABASE: LOCAL). No auth, no cloud, no payments.
5. **Zen, beach/sand design system** with full dark mode.
6. **Basic SEO** — unique titles/descriptions, sitemap, robots, Open Graph image,
   JSON-LD structured data (Course/HowTo).
7. **Honest content** — every lesson labeled as a simplified, self-paced introduction
   intended for relaxation; not a substitute for instruction from a certified Tai Chi
   teacher.

## Explicit non-goals

- No live video clips (no licensed footage; animations replace them — see decisions.md).
- No accounts, cloud sync, payments, or AI features (AI: NONE per intake).
- No PWA/offline (not requested), no analytics (not requested), no comparison pages.
- No i18n framework (English UI; Chinese move names included as content).

## Success criteria (acceptance)

1. From the landing page, a first-time user can reach any lesson and start the animated
   demonstration in ≤ 2 clicks.
2. Every lesson renders: animated figure, step list, breath cue, tips, and (where present)
   audio guide.
3. Completing a lesson persists (survives refresh) and lights a stone in the zen garden.
4. Dark mode toggle persists and matches the system preference by default.
5. All pages render with zero console errors and pass axe-core automated checks.
6. `npm ci && npm run lint && npm run typecheck && npm test && npm run build` all pass
   from a clean checkout.
7. No fabricated claims: no fake testimonials, no invented stats, no unverified
   performance numbers; demo content labeled "Example".

## Content integrity

- All instructional text is written in-house for this project; move names/translations
  are public-domain cultural knowledge (Yang-style short form names).
- The animated figures are original artwork (code-drawn), not copied from any teacher's
  choreography videos. Movements are simplified and stylized.
- Legal pages are marked **"Draft — requires professional review before commercial use."**
- The breathing and lesson content includes a relaxation/health disclaimer and is not
  medical advice.
