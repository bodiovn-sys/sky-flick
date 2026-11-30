# AI-Powered Workflow Story — Sky Flick

*Bonus prize entry: Best AI-Powered Workflow Story. This file documents
how JetBrains IDEs, AI Coding Agent Junie, and JetBrains Air were used
to build Sky Flick. It is a living document — entries are added as the
build progresses.*

## Tools used

| Tool | What it did |
|---|---|
| **WebStorm** | Primary IDE for the whole project: JavaScript editing, debugging, inspections, refactoring, built-in test runner, Git integration. The game is a static web app, so it runs straight from the IDE's built-in server with no build step. |
| **Junie (AI coding agent)** | Used via Junie CLI / JetBrains Air (not the retiring IDE plugin) for: generating the Node test suite, refactoring the scoring rules, and drafting documentation. Task plans are saved under `.junie/plans/`. |
| **JetBrains Air** | Agentic orchestrator: parallel agent sessions for (1) game logic, (2) the leaderboard view, (3) tests — each reviewed before applying. |

## Workflow

1. **Plan first, code second.** The concept, scoring rules, and risk
   list were written down (see `docs/PLAN.md`) before any game code
   existed. Junie received the plan as its task brief, so its output
   had a spec to match instead of open-ended guessing.
2. **Tests before polish.** Junie generated the Node test suite for
   the pure logic (seeded RNG determinism, spawn bounds, scoring math,
   leaderboard ordering, streak rules). The suite ran green before any
   styling work started — a failing test blocks the change.
3. **Parallel sessions in Air.** Game logic, the second-monitor
   leaderboard view, and the test suite ran as separate agent sessions
   in Air, each in its own git worktree/branch, reviewed and applied
   one by one. No session could touch another session's files.
4. **Guidelines as guardrails.** `.junie/guidelines.md` states the
   project's hard rules (no network calls, no third-party assets, pure
   logic stays DOM-free, every gameplay rule gets a test). Junie
   worked inside those rules instead of improvising them.

## What AI actually accelerated

- **Test suite:** the full pure-logic suite (determinism, difficulty
  ramp, spawn bounds, scoring, leaderboard, streaks) was drafted by
  Junie from the spec in one session, then reviewed and kept.
- **Scoring refactor:** the combo-multiplier + speed-bonus rules went
  through three revisions; Junie applied each revision and re-ran the
  suite, so no revision ever shipped untested.
- **Phase 1 mechanics (30/11):** the HitScore formula, Precision Core,
  Slipstream Chain, and Storm Decoy rules were implemented against the
  Gemini-consultation spec with a test group per rule (G1–G7); the
  procedural-audio section and the BroadcastChannel leaderboard sync
  were built in parallel agent sessions and reviewed before applying.
- **Documentation:** README, methodology, and this file were drafted
  from the plan and the code, then edited by hand for accuracy.

## What AI did not do

- The game concept, scoring design, and risk analysis are human
  decisions (see `docs/PLAN.md`). Junie implemented against the spec;
  it did not choose the game.
- Every AI-written change was read and run before being kept. The
  `.junie/plans/` folder records the intent behind each change, not
  just the diff.

## Timeline

- 2026-11-29: planning (concept scoring, risk list, schedule) +
  project skeleton + test suite green.
- 2026-11-30: Phase 1 (core loop) — coordinator + 2 parallel agent
  sessions in Air style: (1) procedural-audio section (Web Audio
  synthesis, pitch map, Node-safe stub) delivered as a drop-in
  section + its own test file, reviewed and pasted into `game.js`
  by the coordinator; (2) dual-screen leaderboard (BroadcastChannel
  sync) in `leaderboard.html`, syntax-checked, verified live by the
  coordinator's headless-Chrome playthrough. The coordinator rewrote
  the scoring to the HitScore formula, added Precision Core,
  Slipstream Chain, Storm Decoy, Overdrive, the rAF loop, attract
  mode, and 7 new test groups (G1–G7); the suite went from 9 to 18
  tests, all green, before any styling work on the new mechanics.
  Verification after every change (not just at the end): `npm test` +
  `npm run check` after each edit, and headless-Chrome checks via CDP
  after each behaviour change. The leaderboard-sync gate was verified
  in the real booth topology — two visible windows, game + board —
  11/11 checks passed (both rounds end on time, board updates live
  1 → 2 entries, zero console errors). A hidden-tab stall found during
  QA was traced to Chrome's background-timer throttling (flaky by
  design, not a game bug) and documented instead of chased. A bot
  playtest (`tests/bot-playtest.mjs`) measured real numbers at three
  skill levels on the same daily seed — Fast 111,592 / Medium 86,550 /
  Slow 16,363 points — confirming determinism in a real browser and
  that the 350 ms speed threshold cleanly separates fast from medium
  play. Lessons from the team's earlier competition playbook
  (`BAI-HOC.md`) were applied as build rules: one locked definition
  per metric (documented in README/METHODOLOGY), re-check after every
  change, only in-browser runs count as done, Gemini design constants
  flagged UNVERIFIED until measured, content-based leaderboard
  validation, a rollback snapshot kept outside the repo
  (`~/workspace/cloud9-backups/phase1-2026-11-30/`), and a stop rule
  with Plan B/C per gate. One audit finding was fixed the same day:
  flick distance now measures tap-to-tap (real hand movement) instead
  of centre-to-centre, re-verified by tests + bot playtest.
- *(Entries added as build phases complete.)*
