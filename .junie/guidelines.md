# Junie guidelines for Sky Flick

These conventions apply to every change Junie (or any agent) makes in this repo.
They exist so the game stays fast, testable, and booth-proof.

## Stack
- Vanilla HTML + CSS + JavaScript. No framework, no bundler, no npm
  runtime dependencies. The game must open from a static host (GitHub Pages)
  and work offline.
- `game.js` is the only script. Pure logic at the top (no DOM), DOM wiring
  at the bottom behind a `typeof document !== 'undefined'` guard, Node
  exports at the very bottom. Keep it that way.

## Rules for changes
1. Never add a network call, CDN link, or third-party asset. All art is
   CSS/Unicode. The game must work with Wi-Fi off.
2. Keep the pure-logic section free of DOM access so `npm test` keeps
   passing. Every new gameplay rule gets a test in `tests/game.test.cjs`
   first (or in the same change, never "later").
3. A round is exactly 60 seconds. Targets are big (44–76 px). Controls
   stay mouse-only point-and-click — no tutorial may be required.
4. Scores live in localStorage only (`skyflick.scores.v1`,
   `skyflick.daily.v1`). Never send a score anywhere.
5. Do not use Cloud9, VALORANT, or League of Legends logos, artwork,
   names of agents/champions, or map recreations. All names and art are
   original. "Sky Flick" branding is ours.
6. Keep files small and readable: `game.js` is the logic, `style.css` is
   the look, `index.html` is the structure. No inline JS in HTML except
   the tiny leaderboard mirror on the end screen.
7. When a task is done, run `npm test` and `npm run check` and report
   the result. A failing test blocks the change.

## Junie plans
- Save each task plan under `.junie/plans/` (one file per task, named
  `<date>-<short-task>.md`) so reviewers can see the intent behind a
  change, not just the diff.
