# Plan — Phase 1 core loop (2026-11-30)

Coordinator task: build the Phase 1 core loop early (schedule said
1–6/12; started 30/11). Scope = PLAN.md + Gemini rounds 7/8/9 spec.

## What was built
- HitScore = 100 x ZoneMult (core 1.5 / outer 1.0) x SpeedMult (1.3 if
  reaction < 350ms) x StreakMult (1.0 / 1.5@5 / 2.0@10 / 3.0@20 / 4.0@30).
  Replaces the skeleton scoring (100 x combo mult + flat speed bonus).
- Precision Core: bullseye radius 50% -> 30% of target radius across
  the round; zone decided by tap distance from target centre.
- Slipstream Chain: every 3-4 spawns a 1-2-3 chain in a 34px cluster,
  3.2s deadline, 1.5x completion bonus. Out of order / expired = broken.
- Storm Decoy: from 15s, grey-black targets; hit = -50 pts (floor 0),
  streak broken, counts as a miss. Chance 0 / 0.15 / 0.25 by phase.
- Overdrive: last 15s (45-60s). No points multiplier — faster pace,
  more decoys, amber glow + badge. No "FRENZY" name anywhere (rival's).
- Phases: onboarding 0-15s / escalation 15-45s / overdrive 45-60s.
- Procedural audio (Web Audio API, no files): hit pitch rises with
  streak (520Hz +1 semitone/combo, cap +1 octave), chain arpeggio,
  decoy buzz, start/end/overdrive cues. Mutable, persisted.
- Attract mode: menu idle 20s -> animated demo + pulsing CTA.
- Dual-screen leaderboard: BroadcastChannel 'skyflick-board' +
  storage event + 2s poll; `npm run booth` (127.0.0.1:4173).
  file:// cannot sync (same-origin limit) — documented.
- Game loop: single requestAnimationFrame loop; reset cancels the old
  loop first (Play Again -> first target in ~1 frame, < 1s).
- Daily mode unchanged in shape (UTC seed, streak, top 8) but the
  whole spawn sequence incl. chains/decoys is now deterministic per
  seed (one rng stream, fixed draw order).
- Flick distance measures tap-to-tap (actual click points), not
  centre-to-centre — fixed 30/11 during the BAI-HOC locked-definition
  audit; re-verified by tests + bot playtest.

## Tests
- tests/game.test.cjs: 14 tests (9 kept/updated + 5 new groups
  G1 HitScore, G2 core, G3 chain, G4 decoy, G5 phases, G6 determinism).
- tests/audio.test.cjs: 4 tests (G7 audio pitch map + Node stub safety).
- Total 18/18 green; `npm run check` clean; headless-Chrome
  playthrough QA (render, attract idle, hit, score, end screen,
  reset < 1s, leaderboard sync, zero console errors).
- QA run 3 (30/11, booth topology — game + board in two visible
  windows): 11/11 pass — both rounds end on time, board updates live
  1 → 2 entries. Earlier same-window QA failed the sync check; root
  cause was Chrome background-timer throttling on the hidden tab
  (flaky by design) + two QA-script bugs of mine (wrong selector
  `#board-list` vs `#lb`, stale tabs polluting shared localStorage).
- Bot playtest (30/11, `tests/bot-playtest.mjs`, same daily seed):
  Fast 111,592 pts (140/140, chain +22,183), Medium 86,550 (139/140,
  +17,550), Slow 16,363 (38/140, +2,788). Determinism confirmed in
  the browser (identical spawn sequence all 3 runs). 350 ms threshold
  separates fast/medium cleanly; target TTL (550–950 ms), not the
  3.2 s chain deadline, is the binding constraint for slow players.

## BAI-HOC.md lessons applied (user order 30/11 08:32)
1. Locked metric definitions (README/METHODOLOGY): one definition
   per metric, shared by game/tests/report/leaderboard.
2. Re-check after every change: npm test + check after each edit,
   headless Chrome after each behaviour change.
3. Only in-browser runs count as done (QA run 3 + bot playtest).
4. Gemini constants flagged UNVERIFIED until measured; 350 ms
   threshold + chain/TTL behaviour now measured, rest still assumed.
5. Content-based validation: only `?booth=1` param exists, UI-only,
   no score path; no console/eval/debug hooks in shipped code.
6. Rollback snapshot outside the repo:
   `~/workspace/cloud9-backups/phase1-2026-11-30/`; change log in
   AI_SHOWCASE.md; version stays 0.1.0 (no bump).
7. Gates mapped (npm test, headless Chrome, reset <1s, leaderboard
   sync) + Plan B/C: hidden-tab stall → booth uses two visible
   windows (verified); if a mechanic stalls, tune per bot numbers,
   don't burn the phase.
8. No copy of the rival: no golden target / FRENZY / Track / 4 modes
   in code or game; only docs mention the rival by name (analysis).

## Judgement calls (deviations from PLAN.md §5, recorded)
1. Scoring formula replaced (see above) — PLAN §5 had the skeleton
   formula; the task brief's Gemini formula is the Phase 1 spec.
2. Chain "radius 34px" read as: chain targets cluster within 34px of
   one anchor point (positions = anchor +/- 34px per axis).
3. Overdrive has no score multiplier (brief gives no number); its
   effect is pace + decoy rate + visual.
4. Audio lives inside game.js, not a separate file — the repo
   guideline says "game.js is the only script".
5. `node --test tests/` does not work on Node 24 (treated as a module
   path); test script is now `node --test "tests/*.test.cjs"`.

## Delegation (Air style, reviewed before applying)
- Audio subagent: /tmp/skyflick-audio-section.cjs (drop-in section) +
  tests/audio.test.cjs. Verified standalone, then pasted into game.js
  by the coordinator; exports added; miss sfx wired.
- Leaderboard subagent: leaderboard.html only (BroadcastChannel +
  fine-print). Syntax-checked; live sync verified in QA.

## Still open for Phase 2
- Daily + leaderboard + analytics polish per PLAN §6 (already partly
  in: daily seed/streak/top 8 exist; Phase 2 adds depth, not basics).
- Tuning from bot numbers: consider flattening the x4 streak tier
  (7x fast-vs-slow spread); human decoy-hit rate still unmeasured
  (bot avoids decoys perfectly); human reaction distribution.
- WebStorm inspection, gameplay GIF, JUDGE-PATH-TEST.md — Phase 3
  parity workstream, NOT Phase 1. (First bot playtest + tuning
  report already done in Phase 1, 30/11, under the BAI-HOC order.)
- Repo still blocked (R21): user must create empty public repo
  `sky-flick` on GitHub; Devpost registration for JetBrains codes
  (30/11-5/12) still pending on the user side.
