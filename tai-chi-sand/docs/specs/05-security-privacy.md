# 05 — Security & Privacy

## Threat model (client-rendered static app, no backend data)

Assets: user's local progress/settings (device-only), page integrity, no secrets.
Threats considered: XSS via stored content (none stored server-side; but lesson content
and storage values must never be injected as HTML), storage tampering/corruption,
tracking (none by design), dependency supply-chain (audit + lockfile + overrides).

## Controls

1. **No secrets in code.** No API keys exist. `.env*` is gitignored; a
   `.env.example` (empty) documents nothing is required.
2. **Security headers** (`next.config.ts`, `headers()`): `Content-Security-Policy`
   (default-src 'self'; style-src 'self' 'unsafe-inline' for Tailwind/inline styles;
   img-src 'self' data:; media-src 'self'; script-src 'self' 'unsafe-inline' for the
   pre-hydration theme script; connect-src 'self'; frame-ancestors 'none'; base-uri
   'self'; form-action 'self'; object-src 'none'), `X-Content-Type-Options: nosniff`,
   `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`,
   `Permissions-Policy` (camera=(), microphone=(), geolocation=()).
3. **No unsafe HTML injection.** User-derived data never enters `dangerouslySetInnerHTML`.
   Lesson content is static, typed data. Storage values are validated with zod and only
   rendered through React text nodes. (The static pose SVG is generated from validated
   angle numbers, not strings.)
4. **Storage hardening** (`lib/persistence`): single key `tcs.progress.v1`; schema
   `{ version, completedLessons[], totalMinutes, sessions, lastPracticed, settings }`;
   read → parse → zod-validate → sanitize → else reset; writes wrapped in try/catch
   (quota/private-mode fallback to in-memory).
5. **Dependency hygiene**: lockfile committed; `npm audit` runs in CI gate; the two
   known advisories patched via overrides (postcss 8.5.25, sharp 0.35.3) with audit = 0.
6. **Content integrity**: no fabricated testimonials/stats; legal pages labeled drafts;
   health disclaimer present (relaxation practice, not medical advice).

## Privacy

- Zero trackers, zero analytics, zero cookies set by the app, no third-party requests
  at runtime (fonts are system; images/audio self-hosted). Documented in /privacy.
- All user data stays on the user's device (localStorage), is never transmitted.
- No accounts → no personal data collection by design.

## Residual risks (documented, accepted)

- CSP uses `'unsafe-inline'` for styles (Tailwind v4 runtime conventions) and one
  inline theme script; acceptable for a static, self-hosted content site; revisit if
  the app grows server-rendered dynamic content.
- localStorage data is not encrypted (device-local by design; nothing sensitive stored).
- Third-party static host (Vercel) sees standard HTTP logs; out of our control and
  stated in /privacy.
