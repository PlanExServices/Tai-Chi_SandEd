# 02 — UX & Design Specification

## Design direction

"Beach at golden hour, body moving like water." Warm sand tones, soft ocean teal,
rounded organic shapes, slow motion. The interface should feel like a deep breath:
generous whitespace, gentle typography, nothing flashing or urgent.

## Information architecture

```
/                 Landing — hero, how it works, lesson preview, breathe teaser, footer
/learn            Practice hub — lesson grid + zen garden progress + practice timer
/learn/[slug]     Lesson player — animated figure, steps, audio, completion
/breathe          Breathing companion — box breath with animated circle
/about            About the practice + disclaimer
/privacy          Privacy (Draft)
/terms            Terms (Draft)
/404              Not found — zen-styled
```

## Route / UI states (all defined)

| State                     | Where         | Behavior                                                                        |
| ------------------------- | ------------- | ------------------------------------------------------------------------------- |
| First visit               | /learn        | Zen garden empty (all stones dark), "Begin your practice" CTA, lessons unlocked |
| Lesson complete           | /learn/[slug] | "Lesson complete" state; stone lights; confetti-free calm confirmation          |
| All complete              | /learn        | Garden fully lit; encouragement copy                                            |
| Corrupted/missing storage | any           | Graceful reset to defaults (documented in storage.ts), UI unaffected            |
| Storage disabled          | any           | In-memory fallback; subtle notice on /learn                                     |
| Playing                   | player        | Figure animates, step ticker advances, breath cue updates, audio (if on) plays  |
| Paused                    | player        | Figure freezes at current pose; resume button                                   |
| Reduced motion            | player        | Auto-animation off; user steps poses manually with Prev/Next                    |
| Audio missing/failed      | player        | Toggle disabled with tooltip; visual mode unaffected                            |
| Loading route             | any           | Skeleton/zen pulse (no layout shift)                                            |
| Not found slug            | /learn/[slug] | 404 page with link to hub                                                       |

## Interaction model

- **Click count to practice**: landing → "Start practicing" → hub → lesson card → Start.
- **Player controls**: Play/Pause, Step back/forward, speed (0.75×/1×/1.25×), audio
  guide toggle, "Mark complete" (appears after ≥1 full loop or manual click).
- **Zen garden**: each lesson is a stone; completed stones glow warm sand; tooltip shows
  lesson name.
- **Breathing**: user picks 2/4/6 rounds of box breath (4s in — 4s hold — 4s out — 4s
  hold); animated circle expands/contracts; "session complete" calm state.

## Design tokens (v1 — see decisions.md for rationale)

Light ("day tide") / Dark ("night tide"):

| Token                       | Light     | Dark      |
| --------------------------- | --------- | --------- |
| bg (sand paper / deep sea)  | `#F6F0E4` | `#0E2A28` |
| surface (foam / tide pool)  | `#FFFDF6` | `#163432` |
| ink (driftwood / pale sand) | `#43392E` | `#EFE2C8` |
| ink-muted                   | `#7A6C58` | `#B7A98C` |
| primary (dune)              | `#B07D4F` | `#D9A96E` |
| primary-ink (on dune)       | `#FFFDF6` | `#33230F` |
| accent (sea)                | `#2F6E6B` | `#7FBFB6` |
| accent-soft (sky)           | `#A9CBD6` | `#2E5B5A` |
| hairline (wet sand line)    | `#E3D6BE` | `#2A4A46` |
| focus ring                  | `#2F6E6B` | `#7FBFB6` |
| error                       | `#A44A3F` | `#E0A99F` |

Type: headings Georgia/serif (calm editorial), body system-ui; generous line-height
(1.7 body). Radii 16–24px; soft shadows with warm tint. Motion: 240–480ms ease-in-out,
everything optional under `prefers-reduced-motion`.

## Dark mode

- Toggle in header: Light / Dark / System. Persisted in localStorage. Default System.
- Inline script in `<head>` applies the class pre-hydration (no flash).
- Full contrast passes (WCAG AA target) in both themes; verified by axe-core.

## Accessibility commitments

- Keyboard-only: all controls focusable, visible focus ring, logical tab order,
  figure skippable (aria-hidden decorative sand) or announced (role="img" + label).
- Touch targets ≥ 44×44px; 375px viewport tested; 200% text zoom tested.
- `prefers-reduced-motion` honored (static step-through mode; no looping ripples).
- `<html lang="en">`, landmarks (`header/nav/main/footer`), one `h1` per page.
- No color-only meaning (completion shown with icon + text, not color alone).

## Tone

Warm, unhurried, encouraging, plain language. No hype, no fake urgency. Example voice:
"Raise your arms as if lifting the morning tide. Breathe in slowly."
