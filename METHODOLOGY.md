# Methodology — Sky Flick

## The problem (Category 3: Event Mini Game)

A Cloud9 event booth has one hard constraint: a fan walking up must
understand the game in two seconds, finish a session in under three
minutes, and immediately want to play again — while the queue keeps
moving. Most fan games fail one of those three: they need a tutorial,
they run too long, or they have no reason to replay. A booth game
also has to survive the event environment: repeated sessions, no
reliable Wi-Fi, and a second monitor that should show something worth
watching.

## The approach

**One skill, one minute, one score.** Sky Flick is a 60-second aim
trainer: targets pop up, you tap them before they vanish. That is the
entire ruleset — mouse-only point-and-click, no tutorial. Three
design decisions carry the rest:

1. **A useful gamer skill, not just a toy.** Flick shots and reaction
   time are real competitive skills. Every round ends with a scouting
   report (average/best reaction in milliseconds, best combo, longest
   flick, bullseyes, chain bonus) instead of just a number. A coach
   could read the same report a scout would care about; a fan gets a
   concrete thing to improve. The Precision Core (bullseye ×1.5, core
   shrinking across the round) and the Slipstream Chain (numbered 1-2-3
   flick sequence with a 1.5× bonus) measure flick quality, not just
   speed — and the Storm Decoy punishes careless tapping.
2. **A shared daily challenge.** The target sequence is seeded from
   the UTC date (deterministic RNG), so everyone who plays on the same
   day faces the same challenge. That turns a solo drill into a shared
   contest: "beat today's top score." Streaks reward coming back.
3. **A leaderboard that needs no network.** Scores live in
   `localStorage` on the booth machine. `leaderboard.html` is a
   big-screen view for a second monitor that refreshes instantly when
   a round ends (BroadcastChannel + `storage` event + 2s poll) — no
   Wi-Fi, no server, nothing to set up at the venue. Booth mode
   (`?booth=1`) adds an attract screen and auto-resets 15 seconds
   after each round, so the station is always ready for the next
   player. The menu shows an animated attract demo after 20 seconds
   idle, and the whole game has procedural Web Audio sound
   (synthesized, mutable) with zero audio files.

## How it is built

- **Stack:** vanilla HTML + CSS + JavaScript, zero dependencies, zero
  build step. The game opens from any static host (GitHub Pages) and
  works fully offline.
- **Separation:** pure game logic (spawning, scoring, streaks,
  chains, decoys, leaderboard) sits at the top of `game.js` with no
  DOM access, so it is unit-tested with Node (`npm test`). DOM wiring
  is isolated below. The game loop is a single `requestAnimationFrame`
  loop; resetting cancels the old loop first, so Play Again restarts
  in about one frame (well under the 1-second booth requirement).
  Difficulty ramps linearly across the round: spawn interval shrinks
  from 750 ms to 380 ms, target lifetime from 950 ms to 550 ms, in
  three phases (onboarding 0–15s, escalation 15–45s, overdrive 45–60s).
  Sound is synthesized live with the Web Audio API (no audio files);
  the hit pitch rises with the streak.
- **Fairness by construction:** the seeded RNG makes the daily
  challenge identical for everyone — one rng stream, fixed draw order,
  so a daily seed reproduces the exact same spawn sequence including
  chains and decoys; spawn positions are always fully inside the
  field; the test suite verifies determinism, spawn bounds, scoring
  math, chain/decoy rules, leaderboard ordering, and streak rules.
- **JetBrains tools:** WebStorm (IDE), Junie via CLI / JetBrains Air
  (AI coding agent), Air as the parallel-task orchestrator. See
  `AI_SHOWCASE.md` for the workflow story and `.idea/` + `.junie/`
  in this repo as tooling evidence.

## Locked metric definitions

One definition per metric, shared by game, tests, scouting report,
and leaderboard — see the same section in `README.md` for the full
list (HitScore, reaction, flick distance tap-to-tap, accuracy,
streak multiplier, chain bonus, decoy penalty). The numbers below
are the measured values behind those definitions.

## Measured numbers (bot playtest, headless Chrome, 30/11/2026)

Three skill levels, same daily seed, full 60 s rounds
(`tests/bot-playtest.mjs`): Fast (150 ms delay) 111,592 pts, 140/140
hits, avg reaction 168 ms, chain bonus +22,183; Medium (400 ms)
86,550 pts, 139/140, 420 ms, +17,550; Slow (800 ms) 16,363 pts,
38/140, 827 ms, +2,788. Spawn sequence identical across runs
(140 targets, 23 chains, 14 decoys) — determinism confirmed in the
browser. Measured findings: the 350 ms speed threshold separates
fast from medium cleanly; target lifetime (550–950 ms), not the
3.2 s chain deadline, is the binding constraint for slow players;
the ×4 streak tier dominates perfect-play scores (7× spread).
Still assumed (not yet measured): human decoy-hit rate, human
reaction distribution, and the exact top-tier flattening for
Phase 2 tuning. Design constants from the Gemini consultation
(chain deadline 3.2 s, radius 34 px, HitScore coefficients,
350 ms threshold) are treated as hypotheses until a playtest
measures them — the 350 ms threshold and the chain/TTL behaviour
above are now measured; the rest remain hypotheses.

## What "done" looks like

A complete loop — attract → 60-second round → scouting report →
leaderboard → auto-reset — running from a public link, demonstrated
end-to-end in a sub-3-minute video, with the full test suite green.
