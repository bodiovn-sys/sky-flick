# 🎯 Sky Flick — a Cloud9 booth aim trainer

**Competition:** Cloud9 x JetBrains: Sky's The Limit Hackathon 2026 (Devpost)
**Category:** 3 — Event Mini Game
**Demo:** https://bodiovn-sys.github.io/sky-flick/ *(enable GitHub Pages on `main` — see below)*
**Demo video:** *(YouTube link — added before submission)*
**Author:** Le Hoang (bodiovn) — solo

## The game

60 seconds. How fast are your flicks?

Sky Flick is a fast, replayable aim trainer built for a Cloud9 event
booth. Targets pop up across the field — tap one before it vanishes.
Hits build your streak (multiplier up to ×4); fast hits (under 350 ms)
earn a ×1.3 speed bonus. Tapping empty space counts as a miss and
resets the streak. Every round ends with a **scouting report**: score,
accuracy, average and best reaction time, best combo, longest flick,
bullseyes, and chain bonus — reaction time is a real scouting metric,
so the game doubles as a fun reaction lab.

- **Precision Core:** every target has a bright bullseye centre worth
  ×1.5. The core shrinks as the round goes on, so late-round bullseyes
  take real skill.
- **Slipstream Chain:** every 3–4 spawns, a numbered 1-2-3 chain
  appears in a tight cluster. Hit it in order within 3.2 seconds and
  the chain pays a 1.5× completion bonus.
- **Storm Decoy:** from 15 seconds in, grey decoy targets appear.
  Tapping one costs 50 points and breaks your streak.
- **Overdrive:** the last 15 seconds — faster pace, more decoys, the
  field glows amber. The round runs in three phases: onboarding
  (0–15s), escalation (15–45s), overdrive (45–60s).
- **Procedural sound:** all effects are synthesized live with the Web
  Audio API — no audio files, no network, works offline. The hit blip
  rises in pitch with your streak. Mutable (🔊 button, top right).
- **Attract mode:** leave the menu idle for 20 seconds and it starts
  a silent animated demo to pull the next player in.
- **Daily challenge:** the target sequence is seeded from the UTC
  date, so everyone who plays on the same day faces the *same*
  challenge — built for comparing scores at the booth.
- **Practice mode:** unlimited random rounds.
- **Streak:** playing the daily challenge on consecutive days grows
  your 🔥 streak (stored on this device only).
- **Booth leaderboard:** top 8 scores live in `localStorage` — no
  server, no Wi-Fi needed. Open `leaderboard.html` on a second
  monitor for a live big-screen board; it refreshes instantly when a
  round ends (BroadcastChannel + `storage` event + 2s poll).
  For the live sync to work, open the game and the board from the
  same local server — `npm run booth` (http://127.0.0.1:4173/) — not
  from `file://`, where cross-window sync does not work.
- **Booth mode:** open `index.html?booth=1` for the booth setup —
  attract screen, tap anywhere to play, auto-reset 15 seconds after
  each round.
- **Accessible:** big tap targets (44–76 px), high contrast, mouse-only
  point-and-click, one mode, no tutorial needed, no account, works
  offline.

## What makes it different

Four things no other Category 3 aim trainer in this hackathon has
together: (1) a **daily seed** — the same challenge for everyone, every
day; (2) a **consecutive-day streak**; (3) a **scouting report with
flick distance** (not just a score); (4) **absolute simplicity** — one
mode, understood in two seconds, no tutorial, no modes to choose from.

## Why this game

A Cloud9 booth needs a game a fan can understand in two seconds,
finish in one minute, and immediately want to replay while waiting in
line. An aim trainer is the purest form of that: it showcases a skill
that actually matters to competitive players (flick shots and reaction
time), it needs no explanation, and a local leaderboard turns strangers
in a queue into rivals. The daily seed adds a shared challenge on top:
"beat today's top score" is a reason to come back tomorrow.

## Play it now (no install)

Open `index.html` in any browser, or serve the folder:

```sh
python3 -m http.server 8000
# then open http://localhost:8000/
```

Booth setup (game + live second-screen leaderboard, no Wi-Fi):

```sh
npm run booth
# then open http://127.0.0.1:4173/ and, on the second monitor,
# http://127.0.0.1:4173/leaderboard.html
```

## Files

| File | What it is |
|---|---|
| `index.html` | The game (attract → play → score screens) |
| `game.js` | Game logic + UI + procedural audio. Pure logic on top (Node-testable), DOM wiring below |
| `style.css` | Original styling (CSS only, no external assets) |
| `leaderboard.html` | Big-screen leaderboard view for a second monitor |
| `tests/game.test.cjs` | Node tests for the pure logic (scoring, core, chains, decoys, phases, determinism) |
| `tests/audio.test.cjs` | Node tests for the procedural-audio helpers (pitch map, arpeggio, Node stub safety) |
| `tests/bot-playtest.mjs` | Headless-Chrome bot playtest (manual measurement tool, not part of `npm test`): plays full rounds at a set reaction delay and prints the end-screen numbers |
| `package.json` | `npm test` (node --test), `npm run check`, `npm start`, `npm run booth` |
| `METHODOLOGY.md` | How it works and how it solves the category's problem |
| `AI_SHOWCASE.md` | How JetBrains tools and AI accelerated the build (bonus prize) |
| `docs/PLAN.md` | Concept scoring, risks, and build schedule (working notes) |
| `.idea/` | WebStorm project files (committed as tooling evidence) |
| `.junie/` | Junie guidelines + task plans (committed as tooling evidence) |

## JetBrains tools used

- **WebStorm** — primary IDE: JavaScript editing, debugging, code
  inspections, refactoring, built-in test runner, Git integration.
  The project is a plain static web app, so the whole game runs
  straight from the IDE's built-in server with zero build step.
- **Junie (AI coding agent)** — used via Junie CLI / JetBrains Air
  for generating the test suite, refactoring the scoring rules, and
  drafting documentation. Task plans are saved under `.junie/plans/`.
  (Note: the Junie IDE plugin retires on 3 Dec 2026 — this project
  uses Junie CLI / Air, not the retiring plugin.)
- **JetBrains Air** — agentic orchestrator: parallel agent sessions
  for game logic, the leaderboard view, and tests, each reviewed
  before applying. See `AI_SHOWCASE.md` for the full workflow story.

Why WebStorm and not Rider (which the category page "highly
recommends")? A booth game must open instantly in a browser with no
install — that is the whole point of a booth game, and it is also what
makes judge testing frictionless. Rider is a .NET/Unity IDE; a Unity
build would need a download and install, which is worse for a booth
and worse for judging. WebStorm is the right JetBrains tool for a
browser game, and it is explicitly listed in the Official Rules as an
eligible JetBrains tool.

## Locked metric definitions (one definition everywhere)

Every number on screen comes from exactly one pure function in
`game.js` — the HUD, the scouting report, and the leaderboard entry
all read the same value. No screen re-defines a metric.

- **HitScore** = 100 × ZoneMult × SpeedMult × StreakMult, rounded.
  Zone: bullseye core ×1.5, outer ring ×1.0. Speed: reaction < 350 ms
  ×1.3, else ×1.0. Streak (combo after this hit): ×1.0 base, ×1.5 at
  5, ×2.0 at 10, ×3.0 at 20, ×4.0 at 30. (`hitScore()` in `game.js`.)
- **Reaction (ms)** = `performance.now()` at the tap minus
  `performance.now()` at the target's spawn. Average and best are
  computed over the round's hit reactions only. (`recordHit()` +
  `avgReaction()` / `bestReaction()`.)
- **Flick distance (px)** = straight-line distance between two
  consecutive *tap points* (the actual click coordinates), rounded.
  First hit of a round = 0. The report shows the longest flick.
  (`flickDistance()`.)
- **Accuracy** = hits ÷ shots. A shot is a hit, a tap on empty field,
  or a decoy tap. A target that expires unhit is *not* a shot and
  does not touch accuracy or the streak. The HUD shows accuracy as a
  whole percent; the report shows one decimal — same underlying value.
- **Streak / combo multiplier:** the HUD shows the multiplier for the
  current streak (`streakMultiplier(combo)`); the report shows the
  best combo as a hit count ("Best combo x12" = 12 hits in a row).
- **Chain bonus** = 50% of the chain's own hit points, paid once when
  targets 1-2-3 are hit in order inside the 3.2 s deadline.
- **Decoy penalty** = −50 points, floored at 0, and the streak resets.
- **Leaderboard entry** = `{name, score, avgReactionMs, bestCombo,
  mode, date}` from the same `summarize()` the report uses; entries
  are validated by content (score, seed, date) before insert, never
  trusted by origin alone.

## Measured in the browser — bot playtest 30/11/2026

A scripted bot (`tests/bot-playtest.mjs`, headless Chrome, visible
tab, same daily seed) played full 60 s rounds at three skill levels
— these are **measured numbers**, not design guesses:

| Bot | Delay | Score | Hits | Avg reaction | Best combo | Chain bonus |
|---|---|---|---|---|---|---|
| Fast | 150 ms | 111,592 | 140/140 | 168 ms | x140 | +22,183 |
| Medium | 400 ms | 86,550 | 139/140 | 420 ms | x139 | +17,550 |
| Slow | 800 ms | 16,363 | 38/140 | 827 ms | x38 | +2,788 |

Same seed → identical spawn sequence in all three runs (140 targets,
69 chain targets = 23 chains, 14 decoys) — determinism verified in a
real browser, not just in Node. Displayed avg/best reaction =
bot delay + 18–27 ms overhead at all three levels, confirming the
reaction definition end to end.

What the measurements say: the 350 ms speed threshold cleanly
separates fast from medium play (fast gets ×1.3 on nearly every hit;
medium's best reaction was 401 ms — zero speed bonuses). The chain
deadline (3.2 s) is not the binding constraint — target lifetime
(550–950 ms) is: at 800 ms delay most targets expire before the tap,
so chains rarely complete and only 38/140 targets get hit. The ×4
streak tier dominates perfect-play scores (~7× spread fast vs slow);
flattening the top tier is a Phase 2 tuning question, not a Phase 1
defect. Human decoy-hit rate is still unmeasured (the bot avoids
decoys perfectly) — Phase 3 playtest.

**Known browser limit (measured):** Chrome throttles timers of a
*hidden* tab, so a round left in a background tab can stall just
before the 60 s mark (probes: same scenario ended fine once, stalled
past +80 s another time — flaky by Chrome design, 0 console errors).
The booth runs game + leaderboard as two *visible* windows, where
this never happens — verified 11/11 in a two-window headless-Chrome
QA (both rounds end on time, board updates live 1 → 2 entries).

## Tests run

```sh
npm test    # node --test, pure-logic suite
npm run check  # node --check game.js + tests
```

- Seeded RNG determinism: same seed → identical target sequences,
  including chains and decoys (daily seed reproduces the whole round).
- Difficulty ramp: spawn interval and target lifetime shrink across
  the 60-second round; three phases (onboarding / escalation /
  overdrive).
- Targets always spawn fully inside the field; chain targets cluster
  within 34 px.
- Scoring (HitScore): 100 × zone (core 1.5 / outer 1.0) × speed
  (1.3 under 350 ms) × streak (1.0 / 1.5 / 2.0 / 3.0 / 4.0 at
  0 / 5 / 10 / 20 / 30 hits), rounded.
- Precision Core: bullseye radius shrinks from 50% to 30% of the
  target radius across the round.
- Slipstream Chain: 3 numbered targets, in-order completion pays a
  1.5× bonus; out-of-order or past the 3.2s deadline breaks the chain.
- Storm Decoy: none before 15s; hitting one costs 50 points (floor 0)
  and breaks the streak.
- Procedural audio: hit pitch rises with the streak, capped at one
  octave; chain arpeggio rises; decoy buzz is lower than the hit blip.
- Leaderboard: sorted by score desc, ties by faster average reaction,
  capped at 8.
- Daily streak: consecutive UTC days increment, a gap resets to 1.

## License

MIT — see `LICENSE`.

## Notes for judges

- Everything runs client-side. There is no server, no account, no
  tracking, and nothing leaves the device.
- All names, artwork, and assets are original. No Riot Games content,
  no Cloud9 logo, no copyrighted material of any kind is used.
- The seeded-RNG and date-seed utilities were adapted from the
  author's earlier daily-puzzle project (Knot of the Day, Reddit
  Game of the Day Hackathon 2026). Sky Flick itself is a new game
  built for this hackathon, not an update of that project.
