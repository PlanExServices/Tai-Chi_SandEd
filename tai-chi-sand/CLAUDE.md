# Project notes (mirrors AGENTS.md)

This is **Tai Chi in the Sand** — a Next.js 16 App Router app teaching beginner Tai
Chi via animated SVG figures + steps + optional audio. $0 budget, no backend.

Read `AGENTS.md` for architecture rules and the "known pitfalls" section — several
subtle bugs (impure setState updaters, hydration-race clicks in E2E, console
shadowing) were found and fixed during development; the notes will save you the
detour.
