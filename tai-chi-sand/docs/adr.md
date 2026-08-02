# ADR — Dependency & Architecture Decisions

Dates 2026-08-02. Versions verified via `npm view` and recorded in package-lock.json.

| ID     | Decision                     | Version               | Reason                                                                                                                   |
| ------ | ---------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| ADR-1  | next (App Router)            | 16.2.12               | Current stable (dist-tag `latest` verified); App Router for metadata/SEO; official scaffold                              |
| ADR-2  | react / react-dom            | 19.2.x                | Peer-required by next@16                                                                                                 |
| ADR-3  | typescript                   | 5.x (template-pinned) | next@16 template pins 5.x; tsc --noEmit gate                                                                             |
| ADR-4  | tailwindcss                  | 4.3.x                 | Official next template default; CSS-variable tokens                                                                      |
| ADR-5  | zod                          | 4.4.3                 | Boundary validation for storage + lesson data; typed, tiny                                                               |
| ADR-6  | vitest + jsdom               | 4.1.10                | Unit/component tests; TS-native; matches project TS                                                                      |
| ADR-7  | @playwright/test             | 1.62.1                | E2E + axe-core a11y; chromium headless-shell used in CI/sandbox                                                          |
| ADR-8  | prettier (+ tailwind plugin) | latest                | format:check gate                                                                                                        |
| ADR-9  | postcss (override)           | 8.5.25                | Patches GHSA-qx2v-qp2m-jg93 / -6g55-p6wh-862q / -r28c-9q8g-f849 (XSS, file-disclosure, path-traversal); next pins 8.4.31 |
| ADR-10 | sharp (override)             | 0.35.3                | Patches GHSA-f88m-g3jw-g9cj (libvips CVEs) in next's optional dep; API-compatible, build verified                        |

## Architecture decisions

- ADR-11: No server data store, no API routes, no auth/payments/AI/PWA/analytics —
  intake-driven smallest architecture (AUTH NONE, DB LOCAL, AI NONE, PAYMENTS NONE).
- ADR-12: Local persistence behind a typed adapter so a future backend swap touches one file.
- ADR-13: Skeletal figure engine is hand-written (no animation lib) — ~3KB, deterministic,
  unit-testable; satisfies "$0 + no licensed footage".
- ADR-14: All routes prerendered (static); Next server used only for headers/static gen.
- ADR-15: No next/image — plain `<img>` with explicit dimensions (avoids sharp at runtime
  entirely; still override-patched for audit cleanliness).
