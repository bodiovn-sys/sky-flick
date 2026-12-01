/* Sky Flick — a Cloud9 booth aim trainer
 * Category 3 (Event Mini Game), Cloud9 x JetBrains: Sky's The Limit 2026.
 * Pure logic (no DOM) at the top so it can be tested with Node;
 * DOM wiring at the bottom only runs in a browser.
 *
 * Loop: 60-second rounds in three phases (onboarding 0–15s, escalation
 * 15–45s, overdrive 45–60s). Targets pop up at seeded positions; tap one
 * before it vanishes. Hits build a streak (multiplier up to x4); the
 * bright bullseye core pays x1.5 and shrinks as the round goes on.
 * Numbered Slipstream Chains (1-2-3) pay a 1.5x completion bonus.
 * Grey Storm Decoys appear from 15s: hitting one costs 50 points and
 * breaks the streak. Every round ends with a scouting report: score,
 * accuracy, avg/best reaction time, best combo, longest flick, bullseyes.
 *
 * Daily mode is seeded from the UTC date (same target sequence for
 * everyone that day, like a shared booth challenge). Practice mode
 * uses a random seed. Scores live in localStorage only — no server,
 * no Wi-Fi needed at the booth.
 */
'use strict';

/* ---------------- constants ---------------- */
const ROUND_MS = 60000;
const SPAWN_START_MS = 750;   // ms between spawns at round start
const SPAWN_END_MS = 380;     // ms between spawns at round end
const TARGET_TTL_START_MS = 950; // how long a target stays, round start
const TARGET_TTL_END_MS = 550;   // how long a target stays, round end
const TARGET_MIN_PX = 44;     // smallest target diameter (big tap target)
const TARGET_MAX_PX = 76;
const MAX_TARGETS = 6;        // max targets alive at once
const BASE_POINTS = 100;
// Scoring (HitScore): 100 x ZoneMult x SpeedMult x StreakMult.
// Zone: bullseye core 1.5, outer ring 1.0. Speed: reaction < 350ms 1.3.
// Streak: 1.0 base, 1.5 at 5, 2.0 at 10, 3.0 at 20, 4.0 at 30.
// The tunables below are `let` (not `const`) so A/B configs can override
// them at runtime via applyConfig() — the defaults are the Phase 2
// ADOPTED config (30/11/2026, measured by bot sweeps, see DECISION_LOG):
// streak tiers 20/2.5 + 30/3.0 (D020, config A), speed 1.15x < 450ms
// (D022), decoy cap 2 alive (D025). applyConfig() is only called from
// the ?cfg= URL hook (test/AB runs) or from Node tests; normal play
// never touches it.
let ZONE_MULT_CORE = 1.5;
const ZONE_MULT_OUTER = 1.0;
let SPEED_FAST_MS = 450;    // reaction < 450ms -> speed multiplier (D022)
let SPEED_MULT_FAST = 1.15;
let STREAK_TIERS = [        // [min streak, multiplier] (D020)
  [30, 3.0], [20, 2.5], [10, 2.0], [5, 1.5], [0, 1.0],
];
let TOTAL_CAP_MULT = 0;     // 0 = no cap; 2.0 caps the total multiplier at 2.0x (D026 Plan B)
// Precision Core: the bullseye is this fraction of the target radius.
let CORE_RATIO_START = 0.5; // round start: generous core
const CORE_RATIO_END = 0.30;  // round end: tight core
// Round phases (ms into the round).
const ESCALATION_START_MS = 15000; // decoys start appearing here
const OVERDRIVE_START_MS = 45000;  // last 15 seconds
// Slipstream Chain: every 3-4 spawns a numbered 1-2-3 chain appears.
const CHAIN_LENGTH = 3;
let CHAIN_DEADLINE_MS = 3200;   // whole chain must finish inside this
let CHAIN_RADIUS_PX = 34;       // chain targets cluster in this radius
let CHAIN_BONUS_MULT = 1.5;     // completing a chain pays 1.5x its points
let CHAIN_EVERY_MIN = 3;        // chain every N spawns: min (3-4 default)
let CHAIN_EVERY_MAX = 4;        // chain every N spawns: max
let CHAIN_GATE_HITS = 0;        // 0 = chains from the start; N = chains only after N hits
let CHAIN_CUTOFF_MS = 0;        // 0 = chains all round; N = no new chain after N ms
// Storm Decoy: grey-black fake target, live from 15s on.
let DECOY_PENALTY_POINTS = 50;  // hitting a decoy costs this (floor 0)
let DECOY_BREAKS_STREAK = true; // hitting a decoy breaks the streak
let DECOY_MAX_ALIVE = 2;        // at most 2 decoys alive at once (D025)
const DECOY_CHANCE_MID = 0.15;    // escalation phase
const DECOY_CHANCE_OVERDRIVE = 0.25;
// Attract mode: the menu shows an animated demo after this long idle.
const ATTRACT_IDLE_MS = 20000;
const LEADERBOARD_MAX = 8;
const SCORES_KEY = 'skyflick.scores.v1';
const DAILY_KEY = 'skyflick.daily.v1';
const BOARD_CHANNEL = 'skyflick-board';

/* ---------------- runtime config override (A/B + bot measurement) ---------------- */
// applyConfig() overrides the tuning `let`s above. Used ONLY by:
//  - the ?cfg=<url-encoded JSON> hook in the DOM wiring (bot sweeps),
//  - Node tests that verify a config behaves as specified.
// Normal play never calls it, so the shipped defaults are untouched.
// Unknown keys are ignored; bad values are ignored (never throws).
function applyConfig(o) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.zoneCore === 'number') ZONE_MULT_CORE = o.zoneCore;
  if (typeof o.speedFastMs === 'number') SPEED_FAST_MS = o.speedFastMs;
  if (typeof o.speedMult === 'number') SPEED_MULT_FAST = o.speedMult;
  if (Array.isArray(o.streakTiers)) {
    STREAK_TIERS = o.streakTiers.map(function (t) { return [t[0], t[1]]; });
  }
  if (typeof o.totalCapMult === 'number') TOTAL_CAP_MULT = o.totalCapMult;
  if (typeof o.coreStart === 'number') CORE_RATIO_START = o.coreStart;
  if (typeof o.chainDeadlineMs === 'number') CHAIN_DEADLINE_MS = o.chainDeadlineMs;
  if (typeof o.chainRadiusPx === 'number') CHAIN_RADIUS_PX = o.chainRadiusPx;
  if (typeof o.chainBonusMult === 'number') CHAIN_BONUS_MULT = o.chainBonusMult;
  if (typeof o.chainEveryMin === 'number') CHAIN_EVERY_MIN = o.chainEveryMin;
  if (typeof o.chainEveryMax === 'number') CHAIN_EVERY_MAX = o.chainEveryMax;
  if (typeof o.chainGateHits === 'number') CHAIN_GATE_HITS = o.chainGateHits;
  if (typeof o.chainCutoffMs === 'number') CHAIN_CUTOFF_MS = o.chainCutoffMs;
  if (typeof o.decoyPenalty === 'number') DECOY_PENALTY_POINTS = o.decoyPenalty;
  if (typeof o.decoyBreaksStreak === 'boolean') DECOY_BREAKS_STREAK = o.decoyBreaksStreak;
  if (typeof o.decoyMaxAlive === 'number') DECOY_MAX_ALIVE = o.decoyMaxAlive;
}
// Snapshot of the live tuning values (lets the bot verify which config
// actually ran — guards against a silently ignored ?cfg= param).
function currentConfig() {
  return {
    zoneCore: ZONE_MULT_CORE, speedFastMs: SPEED_FAST_MS,
    speedMult: SPEED_MULT_FAST, streakTiers: STREAK_TIERS,
    totalCapMult: TOTAL_CAP_MULT, coreStart: CORE_RATIO_START,
    chainDeadlineMs: CHAIN_DEADLINE_MS, chainRadiusPx: CHAIN_RADIUS_PX,
    chainBonusMult: CHAIN_BONUS_MULT, chainEveryMin: CHAIN_EVERY_MIN,
    chainEveryMax: CHAIN_EVERY_MAX, chainGateHits: CHAIN_GATE_HITS,
    chainCutoffMs: CHAIN_CUTOFF_MS, decoyPenalty: DECOY_PENALTY_POINTS,
    decoyBreaksStreak: DECOY_BREAKS_STREAK, decoyMaxAlive: DECOY_MAX_ALIVE,
  };
}

/* ---------------- seeded RNG (adapted from the author's Knot of the Day) ---------------- */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// YYYYMMDD as an integer, e.g. 20261129. Uses UTC so every player,
// in every timezone, gets the same daily challenge.
function dateSeed(date) {
  const d = date || new Date();
  return d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate();
}

function utcDateStr(date) {
  const d = date || new Date();
  return d.toISOString().slice(0, 10); // YYYY-MM-DD
}

function addDaysStr(dateStr, delta) {
  const d = new Date(dateStr + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + delta);
  return d.toISOString().slice(0, 10);
}

/* ---------------- small helpers ---------------- */
function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
function lerp(a, b, t) { return a + (b - a) * t; }

// Difficulty ramps linearly across the round: spawns get faster,
// targets vanish sooner.
function spawnInterval(elapsedMs) {
  return lerp(SPAWN_START_MS, SPAWN_END_MS, clamp(elapsedMs / ROUND_MS, 0, 1));
}
function targetTTL(elapsedMs) {
  return lerp(TARGET_TTL_START_MS, TARGET_TTL_END_MS, clamp(elapsedMs / ROUND_MS, 0, 1));
}

// Round phase: onboarding 0-15s, escalation 15-45s, overdrive 45-60s.
function roundPhase(elapsedMs) {
  if (elapsedMs >= OVERDRIVE_START_MS) return 'overdrive';
  if (elapsedMs >= ESCALATION_START_MS) return 'escalation';
  return 'onboarding';
}

function targetSize(rng) {
  return Math.round(TARGET_MIN_PX + rng() * (TARGET_MAX_PX - TARGET_MIN_PX));
}

// Random position fully inside the field (target never clipped).
// Draw order is fixed (x, y, size) so a seed reproduces the sequence.
function spawnPosition(rng, fieldW, fieldH, size) {
  const x = Math.round(rng() * Math.max(0, fieldW - size));
  const y = Math.round(rng() * Math.max(0, fieldH - size));
  return { x: x, y: y };
}

function makeTarget(rng, fieldW, fieldH, elapsedMs) {
  const size = targetSize(rng);
  const pos = spawnPosition(rng, fieldW, fieldH, size);
  return { x: pos.x, y: pos.y, size: size, ttl: Math.round(targetTTL(elapsedMs)) };
}

/* ---------------- scoring ---------------- */
function zoneMultiplier(zone) {
  return zone === 'core' ? ZONE_MULT_CORE : ZONE_MULT_OUTER;
}
function speedMultiplier(reactionMs) {
  return reactionMs < SPEED_FAST_MS ? SPEED_MULT_FAST : 1.0;
}
function streakMultiplier(streak) {
  for (let i = 0; i < STREAK_TIERS.length; i++) {
    if (streak >= STREAK_TIERS[i][0]) return STREAK_TIERS[i][1];
  }
  return 1.0;
}
// HitScore = 100 x ZoneMult x SpeedMult x StreakMult (rounded).
// TOTAL_CAP_MULT > 0 caps the COMBINED multiplier (D026 Plan B).
function hitScore(comboAfterHit, reactionMs, zone) {
  const mult = zoneMultiplier(zone) *
    speedMultiplier(reactionMs) *
    streakMultiplier(comboAfterHit);
  const capped = TOTAL_CAP_MULT > 0 ? Math.min(mult, TOTAL_CAP_MULT) : mult;
  return Math.round(BASE_POINTS * capped);
}
function flickDistance(x1, y1, x2, y2) {
  return Math.round(Math.hypot(x2 - x1, y2 - y1));
}

/* ---------------- Precision Core ---------------- */
// Bullseye radius as a fraction of the target radius: shrinks across
// the round, so late-round core hits are worth more skill.
function coreRadiusRatio(elapsedMs) {
  return lerp(CORE_RATIO_START, CORE_RATIO_END, clamp(elapsedMs / ROUND_MS, 0, 1));
}
// Which zone did a tap at (hitX, hitY) land in on this target?
function hitZone(target, hitX, hitY, elapsedMs) {
  const cx = target.x + target.size / 2, cy = target.y + target.size / 2;
  const coreR = (target.size / 2) * coreRadiusRatio(elapsedMs);
  return Math.hypot(hitX - cx, hitY - cy) <= coreR ? 'core' : 'outer';
}

/* ---------------- Storm Decoy ---------------- */
function decoyChance(elapsedMs) {
  const phase = roundPhase(elapsedMs);
  if (phase === 'overdrive') return DECOY_CHANCE_OVERDRIVE;
  if (phase === 'escalation') return DECOY_CHANCE_MID;
  return 0; // onboarding: no decoys, learn the game first
}

/* ---------------- Slipstream Chain ---------------- */
// A chain is 3 same-size targets clustered within CHAIN_RADIUS_PX of
// one anchor point, numbered 1-2-3. Hit them in order, inside the
// deadline, and the chain pays 1.5x its points as a bonus.
function createChain(rng, fieldW, fieldH, elapsedMs) {
  const size = targetSize(rng);
  const anchor = spawnPosition(rng, fieldW, fieldH, size);
  const targets = [];
  for (let i = 0; i < CHAIN_LENGTH; i++) {
    const dx = Math.round((rng() * 2 - 1) * CHAIN_RADIUS_PX);
    const dy = Math.round((rng() * 2 - 1) * CHAIN_RADIUS_PX);
    targets.push({
      x: clamp(anchor.x + dx, 0, Math.max(0, fieldW - size)),
      y: clamp(anchor.y + dy, 0, Math.max(0, fieldH - size)),
      size: size,
      ttl: Math.round(targetTTL(elapsedMs)),
      num: i + 1,
    });
  }
  return { targets: targets, deadlineMs: CHAIN_DEADLINE_MS, startedAt: elapsedMs };
}

// Next chain in CHAIN_EVERY_MIN..CHAIN_EVERY_MAX spawns (one rng draw;
// 3-4 by default, exactly the old 3 + (rng() < 0.5 ? 0 : 1) distribution).
function nextChainEvery(rng) {
  return CHAIN_EVERY_MIN + Math.floor(rng() * (CHAIN_EVERY_MAX - CHAIN_EVERY_MIN + 1));
}

// Spawn planner: one rng stream, fixed draw order, so a daily seed
// reproduces the exact same spawn sequence (targets, decoys, chains).
// spawnState = { sinceChain, chainEvery } — mutated in place.
// opts (optional, test/AB only): { hits, decoyAllowed } — the chain gate
// (CHAIN_GATE_HITS / CHAIN_CUTOFF_MS) and the decoy alive-cap are applied
// here so the same seed + same config always yields the same sequence.
function planSpawn(rng, fieldW, fieldH, elapsedMs, spawnState, opts) {
  const chainAllowed =
    (CHAIN_GATE_HITS === 0 || (opts && opts.hits >= CHAIN_GATE_HITS)) &&
    (CHAIN_CUTOFF_MS === 0 || elapsedMs <= CHAIN_CUTOFF_MS);
  if (chainAllowed && spawnState.sinceChain >= spawnState.chainEvery) {
    spawnState.sinceChain = 0;
    spawnState.chainEvery = nextChainEvery(rng);
    return { kind: 'chain', chain: createChain(rng, fieldW, fieldH, elapsedMs) };
  }
  spawnState.sinceChain += 1;
  const decoyAllowed = !opts || opts.decoyAllowed !== false;
  if (decoyAllowed && rng() < decoyChance(elapsedMs)) {
    const decoy = makeTarget(rng, fieldW, fieldH, elapsedMs);
    decoy.decoy = true;
    return { kind: 'decoy', target: decoy };
  }
  return { kind: 'target', target: makeTarget(rng, fieldW, fieldH, elapsedMs) };
}

/* ---------------- round state (pure, testable) ---------------- */
function createRound(seed) {
  return {
    seed: seed >>> 0,
    rng: mulberry32(seed),
    score: 0,
    combo: 0,
    bestCombo: 0,
    hits: 0,
    misses: 0,
    shots: 0,
    reactions: [],   // ms per hit
    flicks: [],      // px per hit
    lastHitX: null,
    lastHitY: null,
    coreHits: 0,     // bullseye hits
    decoyHits: 0,    // decoys tapped (bad)
    chainBonus: 0,   // total bonus points from completed chains
    chainAttempts: 0, // chains where the first target was hit
    chainCompleted: 0, // chains fully completed (1-2-3 in order, in time)
    hitLog: [],      // per hit: {reaction, zone, combo, points} — for C3 + bot analysis
    chain: null,     // active chain: {targets, deadlineMs, startedAt, nextNum, points}
    startedAt: null,
    endedAt: null,
  };
}

function recordHit(state, reactionMs, hitX, hitY, zone) {
  state.combo += 1;
  if (state.combo > state.bestCombo) state.bestCombo = state.combo;
  const pts = hitScore(state.combo, reactionMs, zone || 'outer');
  state.score += pts;
  state.hits += 1;
  state.shots += 1;
  state.reactions.push(reactionMs);
  if (zone === 'core') state.coreHits += 1;
  const flick = (state.lastHitX === null)
    ? 0
    : flickDistance(state.lastHitX, state.lastHitY, hitX, hitY);
  state.flicks.push(flick);
  state.lastHitX = hitX;
  state.lastHitY = hitY;
  state.hitLog.push({ reaction: reactionMs, zone: zone || 'outer', combo: state.combo, points: pts });
  return pts;
}

// Hitting a Storm Decoy: -DECOY_PENALTY_POINTS (never below 0) and,
// unless DECOY_BREAKS_STREAK is false, the streak is broken.
// Counts as a miss for accuracy.
function recordDecoyHit(state) {
  const lost = Math.min(DECOY_PENALTY_POINTS, state.score);
  state.score -= lost;
  if (DECOY_BREAKS_STREAK) state.combo = 0;
  state.misses += 1;
  state.shots += 1;
  state.decoyHits += 1;
  return lost;
}

function recordMiss(state) {
  state.combo = 0;
  state.misses += 1;
  state.shots += 1;
}

// A hit on a chain target. Returns {ok, points, completed, bonus}.
// Out of order, expired, or no active chain -> ok:false and the chain
// is broken (caller scores it as a plain hit instead).
function recordChainHit(state, num, reactionMs, hitX, hitY, zone, elapsedMs) {
  const chain = state.chain;
  if (!chain) return { ok: false, points: 0, completed: false, bonus: 0 };
  if (elapsedMs - chain.startedAt > chain.deadlineMs) {
    state.chain = null;
    return { ok: false, points: 0, completed: false, bonus: 0, expired: true };
  }
  if (num !== chain.nextNum) {
    state.chain = null;
    return { ok: false, points: 0, completed: false, bonus: 0, broken: true };
  }
  if (num === 1) state.chainAttempts += 1;
  const pts = recordHit(state, reactionMs, hitX, hitY, zone);
  chain.points += pts;
  chain.nextNum += 1;
  if (chain.nextNum > CHAIN_LENGTH) {
    const bonus = Math.round(chain.points * (CHAIN_BONUS_MULT - 1));
    state.score += bonus;
    state.chainBonus += bonus;
    state.chainCompleted += 1;
    state.chain = null;
    return { ok: true, points: pts, completed: true, bonus: bonus };
  }
  return { ok: true, points: pts, completed: false, bonus: 0 };
}

function accuracy(state) {
  return state.shots === 0 ? 0 : state.hits / state.shots;
}
function avgReaction(state) {
  if (state.reactions.length === 0) return 0;
  return Math.round(state.reactions.reduce((a, b) => a + b, 0) / state.reactions.length);
}
function bestReaction(state) {
  return state.reactions.length === 0 ? 0 : Math.min.apply(null, state.reactions);
}
function maxFlick(state) {
  return state.flicks.length === 0 ? 0 : Math.max.apply(null, state.flicks);
}

function summarize(state) {
  return {
    score: state.score,
    hits: state.hits,
    misses: state.misses,
    shots: state.shots,
    accuracy: Math.round(accuracy(state) * 1000) / 10, // percent, 1 decimal
    avgReactionMs: avgReaction(state),
    bestReactionMs: bestReaction(state),
    bestCombo: state.bestCombo,
    maxFlickPx: maxFlick(state),
    coreHits: state.coreHits,
    decoyHits: state.decoyHits,
    chainBonus: state.chainBonus,
  };
}

/* ---------------- leaderboard (localStorage, no server) ---------------- */
// Sorted by score desc; ties broken by lower avg reaction first.
function leaderboardInsert(list, entry, max) {
  const out = list.slice();
  out.push(entry);
  out.sort(function (a, b) {
    if (b.score !== a.score) return b.score - a.score;
    return (a.avgReactionMs || 0) - (b.avgReactionMs || 0);
  });
  return out.slice(0, max || LEADERBOARD_MAX);
}

// Daily streak: consecutive UTC days of playing Daily mode.
function dailyStreak(record, todayStr) {
  if (!record || !record.lastPlayed) return 1;
  if (record.lastPlayed === todayStr) return record.streak || 1;
  if (record.lastPlayed === addDaysStr(todayStr, -1)) return (record.streak || 0) + 1;
  return 1;
}


/* ---------------- procedural audio (Web Audio, no files) ---------------- */
// All sound is synthesized: no .mp3, no network, works offline.
// AudioContext is created LAZY — only on the first sfx method call,
// which happens from a user gesture (click / round start), so the
// browser autoplay policy is satisfied. resume() is called if the
// context is suspended. In Node (no window / AudioContext) every
// method is a safe no-op and never throws.

function hitFrequency(combo) {
  const c = (typeof combo === 'number' && isFinite(combo)) ? combo : 0;
  const capped = Math.min(Math.max(c, 0), 12);
  return 520 * Math.pow(2, capped / 12); // +1 semitone per combo, max +1 octave at combo 12
}

function chainFrequencies() {
  return [660, 830, 990]; // E5, G#5, B5 — arpeggio on chain complete
}

function decoyFrequency() {
  return 110; // low buzz for a decoy
}

function createSfx() {
  let enabledFlag = true;
  let ctx = null; // lazy AudioContext, created on first use only

  function audioCtor() {
    if (typeof window === 'undefined') return null;
    const Ctor = window.AudioContext || window.webkitAudioContext ||
      (typeof AudioContext !== 'undefined' ? AudioContext : undefined);
    return (typeof Ctor === 'function') ? Ctor : null;
  }

  function ensureCtx() {
    if (!enabledFlag) return null;
    const Ctor = audioCtor();
    if (!Ctor) return null; // Node / no Web Audio: stub mode
    try {
      if (!ctx) ctx = new Ctor();
      if (ctx.state === 'suspended') {
        const p = ctx.resume();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      }
      return ctx;
    } catch (e) {
      ctx = null;
      return null;
    }
  }

  // One short synthesized tone. opts: { type, duration (s),
  // volume (0..1), delay (s from now), sweepTo (Hz, exponential ramp) }.
  function playTone(freq, opts) {
    const ac = ensureCtx();
    if (!ac) return;
    const o = opts || {};
    const type = o.type || 'sine';
    const duration = o.duration || 0.08;
    const volume = (typeof o.volume === 'number') ? o.volume : 0.15;
    const delay = o.delay || 0;
    const sweepTo = o.sweepTo || null;
    try {
      const t0 = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (sweepTo) osc.frequency.exponentialRampToValueAtTime(sweepTo, t0 + duration);
      gain.gain.setValueAtTime(volume, t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + duration + 0.02);
    } catch (e) {
      // Audio must never break gameplay: swallow and stay silent.
    }
  }

  function hit(combo) {
    playTone(hitFrequency(combo), { type: 'sine', duration: 0.08, volume: 0.15 });
  }

  function miss() {
    playTone(160, { type: 'sine', duration: 0.12, volume: 0.15 });
  }

  function chain() {
    const freqs = chainFrequencies();
    for (let i = 0; i < freqs.length; i++) {
      playTone(freqs[i], { type: 'sine', duration: 0.09, volume: 0.15, delay: i * 0.07 });
    }
  }

  function decoy() {
    playTone(decoyFrequency(), { type: 'sawtooth', duration: 0.18, volume: 0.15 });
  }

  function start() {
    playTone(440, { type: 'sine', duration: 0.09, volume: 0.15, delay: 0 });
    playTone(660, { type: 'sine', duration: 0.09, volume: 0.15, delay: 0.10 });
  }

  function end() {
    const notes = [523, 659, 784]; // C5, E5, G5
    for (let i = 0; i < notes.length; i++) {
      playTone(notes[i], { type: 'sine', duration: 0.12, volume: 0.15, delay: i * 0.12 });
    }
  }

  function overdrive() {
    playTone(300, { type: 'sawtooth', duration: 0.35, volume: 0.15, sweepTo: 900 });
  }

  const sfx = {
    get enabled() { return enabledFlag; },
    set enabled(v) { enabledFlag = !!v; },
    setEnabled: function (b) { enabledFlag = !!b; return enabledFlag; },
    toggle: function () { enabledFlag = !enabledFlag; return enabledFlag; },
    hit: hit,
    miss: miss,
    chain: chain,
    decoy: decoy,
    start: start,
    end: end,
    overdrive: overdrive,
  };
  return sfx;
}

/* ---------------- DOM wiring (browser only) ---------------- */
if (typeof document !== 'undefined' && typeof window !== 'undefined') {
  (function () {
    const params = new URLSearchParams(window.location.search);
    const BOOTH = params.get('booth') === '1';

    // Test / A-B hooks (no effect in normal play):
    //   ?seed=YYYYMMDD  forces the daily seed (bot sweeps run 10 seeds)
    //   ?cfg=<url-encoded JSON>  overrides tuning via applyConfig()
    // Both are ignored when absent, so the shipped game is unchanged.
    try {
      const cfgParam = params.get('cfg');
      if (cfgParam) applyConfig(JSON.parse(cfgParam));
    } catch (e) { /* bad ?cfg= is ignored, defaults stand */ }

    const $ = function (id) { return document.getElementById(id); };
    const screens = { attract: $('screen-attract'), game: $('screen-game'), end: $('screen-end') };
    const field = $('field');
    const hudTime = $('hud-time'), hudScore = $('hud-score'),
      hudCombo = $('hud-combo'), hudAcc = $('hud-acc');
    const phaseBadge = $('phase-badge');
    const endStats = $('end-stats'), endTitle = $('end-title');
    const nameInput = $('player-name'), saveRow = $('save-row');
    const boardList = $('board-list');
    const boothTag = $('booth-tag');
    const muteBtn = $('btn-mute');

    // Procedural sound (created lazily by createSfx once integrated).
    let sfx = (typeof createSfx === 'function') ? createSfx() : null;
    let muted = false;
    try { muted = window.localStorage.getItem('skyflick.muted.v1') === '1'; } catch (e) {}
    function sfxCall(name, arg) {
      if (!sfx || muted) return;
      try { sfx[name](arg); } catch (e) {}
    }
    function applyMute() {
      if (sfx && sfx.setEnabled) { try { sfx.setEnabled(!muted); } catch (e) {} }
      if (muteBtn) muteBtn.textContent = muted ? '🔇 Sound off' : '🔊 Sound on';
      try { window.localStorage.setItem('skyflick.muted.v1', muted ? '1' : '0'); } catch (e) {}
    }
    if (muteBtn) {
      muteBtn.addEventListener('click', function () { muted = !muted; applyMute(); });
    }
    applyMute();

    // Live leaderboard sync: game posts, leaderboard.html listens.
    let boardChannel = null;
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        boardChannel = new BroadcastChannel(BOARD_CHANNEL);
      }
    } catch (e) { boardChannel = null; }

    let round = null;
    let mode = 'daily';
    let rafId = null;            // single rAF game loop (reset = cancel + restart)
    let lastTickAt = 0;          // last loop() run, for the watchdog below
    let nextSpawnAt = 0;
    let lastHudAt = 0;
    let spawnState = { sinceChain: 0, chainEvery: 3 };
    let liveTargets = []; // {el, bornAt, timeoutId, kind}
    let roundStartPerf = 0;
    let currentPhase = 'onboarding';
    let attractTimer = null;

    function show(name) {
      Object.keys(screens).forEach(function (k) {
        screens[k].classList.toggle('hidden', k !== name);
      });
      if (name === 'attract') armAttractTimer();
      else {
        window.clearTimeout(attractTimer);
        document.body.classList.remove('attract-live');
      }
    }

    // Attract mode: after 20s idle on the menu, show an animated demo.
    function armAttractTimer() {
      window.clearTimeout(attractTimer);
      document.body.classList.remove('attract-live');
      attractTimer = window.setTimeout(function () {
        if (screens.attract && !screens.attract.classList.contains('hidden')) {
          document.body.classList.add('attract-live');
        }
      }, ATTRACT_IDLE_MS);
    }
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (evt) {
      document.addEventListener(evt, function () {
        if (screens.attract && !screens.attract.classList.contains('hidden')) armAttractTimer();
      }, { passive: true });
    });

    function loadScores() {
      try { return JSON.parse(window.localStorage.getItem(SCORES_KEY) || '[]'); }
      catch (e) { return []; }
    }
    function saveScores(list) {
      try { window.localStorage.setItem(SCORES_KEY, JSON.stringify(list)); } catch (e) {}
      try { if (boardChannel) boardChannel.postMessage({ type: 'scores-updated' }); } catch (e) {}
    }
    function loadDaily() {
      try { return JSON.parse(window.localStorage.getItem(DAILY_KEY) || 'null'); }
      catch (e) { return null; }
    }
    function saveDaily(rec) {
      try { window.localStorage.setItem(DAILY_KEY, JSON.stringify(rec)); } catch (e) {}
    }

    function renderBoard() {
      const list = loadScores();
      if (!boardList) return;
      boardList.innerHTML = list.length === 0
        ? '<li>No scores yet — be the first.</li>'
        : list.map(function (e, i) {
          return '<li><span class="rank">#' + (i + 1) + '</span> <b>' +
            escapeHtml(e.name) + '</b> — ' + e.score + ' pts · ' +
            e.avgReactionMs + ' ms avg · ' + e.date + '</li>';
        }).join('');
    }
    function escapeHtml(s) {
      return String(s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }

    function renderHud(elapsedMs) {
      const remain = Math.max(0, Math.ceil((ROUND_MS - elapsedMs) / 1000));
      hudTime.textContent = remain + 's';
      hudScore.textContent = round.score;
      hudCombo.textContent = 'x' + streakMultiplier(round.combo);
      hudAcc.textContent = Math.round(accuracy(round) * 100) + '%';
    }

    function setPhaseBadge(phase) {
      if (!phaseBadge) return;
      if (phase === 'overdrive') {
        phaseBadge.textContent = 'OVERDRIVE';
        phaseBadge.classList.remove('hidden');
        field.classList.add('overdrive');
      } else {
        phaseBadge.classList.add('hidden');
        field.classList.remove('overdrive');
      }
    }

    function clearTargets() {
      liveTargets.forEach(function (t) {
        window.clearTimeout(t.timeoutId);
        if (t.el.parentNode) t.el.parentNode.removeChild(t.el);
      });
      liveTargets = [];
    }

    function spawnTargetEl(t, kind, num, elapsedMs) {
      const el = document.createElement('button');
      el.className = 'target' + (kind === 'decoy' ? ' decoy' : kind === 'chain' ? ' chain' : '');
      el.style.width = t.size + 'px';
      el.style.height = t.size + 'px';
      el.style.left = t.x + 'px';
      el.style.top = t.y + 'px';
      el.setAttribute('aria-label', kind === 'decoy' ? 'decoy' : kind === 'chain' ? 'chain target ' + num : 'target');
      if (kind === 'target') {
        // Bullseye core: bright centre, shrinks as the round goes on.
        const core = document.createElement('span');
        core.className = 'core';
        const corePx = Math.max(10, Math.round(t.size * coreRadiusRatio(elapsedMs)));
        core.style.width = corePx + 'px';
        core.style.height = corePx + 'px';
        el.appendChild(core);
      }
      if (kind === 'chain') {
        const label = document.createElement('span');
        label.className = 'chain-num';
        label.textContent = num;
        el.appendChild(label);
      }
      const bornAt = window.performance.now();
      el.addEventListener('click', function (ev) {
        ev.stopPropagation();
        hitTargetEl(t, el, bornAt, kind, num, ev);
      });
      field.appendChild(el);
      const timeoutId = window.setTimeout(function () {
        // Target expired unhit: remove quietly (no combo penalty).
        if (el.parentNode) el.parentNode.removeChild(el);
        liveTargets = liveTargets.filter(function (x) { return x.el !== el; });
      }, t.ttl);
      liveTargets.push({ el: el, bornAt: bornAt, timeoutId: timeoutId, kind: kind });
    }

    function removeTargetEl(el) {
      const rec = liveTargets.find(function (x) { return x.el === el; });
      if (rec) window.clearTimeout(rec.timeoutId);
      if (el.parentNode) el.parentNode.removeChild(el);
      liveTargets = liveTargets.filter(function (x) { return x.el !== el; });
    }

    function spawnOne() {
      if (!round || liveTargets.length >= MAX_TARGETS) return;
      const elapsed = window.performance.now() - roundStartPerf;
      const decoysAlive = liveTargets.filter(function (x) { return x.kind === 'decoy'; }).length;
      const plan = planSpawn(round.rng, field.clientWidth, field.clientHeight, elapsed, spawnState, {
        hits: round.hits,
        decoyAllowed: DECOY_MAX_ALIVE === 0 || decoysAlive < DECOY_MAX_ALIVE,
      });
      if (plan.kind === 'chain') {
        round.chain = {
          targets: plan.chain.targets,
          deadlineMs: plan.chain.deadlineMs,
          startedAt: plan.chain.startedAt,
          nextNum: 1,
          points: 0,
        };
        plan.chain.targets.forEach(function (ct) {
          spawnTargetEl(ct, 'chain', ct.num, elapsed);
        });
      } else if (plan.kind === 'decoy') {
        spawnTargetEl(plan.target, 'decoy', 0, elapsed);
      } else {
        spawnTargetEl(plan.target, 'target', 0, elapsed);
      }
    }

    function hitTargetEl(t, el, bornAt, kind, num, ev) {
      if (!round) return;
      const reaction = Math.round(window.performance.now() - bornAt);
      const elapsed = window.performance.now() - roundStartPerf;
      // Where exactly did the tap land? (Keyboard activation -> centre.)
      const rect = field.getBoundingClientRect();
      const cx = t.x + t.size / 2, cy = t.y + t.size / 2;
      const clickX = (ev && ev.clientX) ? ev.clientX - rect.left : cx;
      const clickY = (ev && ev.clientY) ? ev.clientY - rect.top : cy;
      const zone = hitZone(t, clickX, clickY, elapsed);
      if (kind === 'decoy') {
        recordDecoyHit(round);
        sfxCall('decoy');
      } else if (kind === 'chain') {
        // Flick distance is measured tap-to-tap (actual click points),
        // not centre-to-centre: it is the player's real hand movement.
        const res = recordChainHit(round, num, reaction, clickX, clickY, zone, elapsed);
        if (res.ok) {
          if (res.completed) sfxCall('chain');
          else sfxCall('hit', round.combo);
        } else {
          // Out of order or expired: plain hit, chain already broken.
          recordHit(round, reaction, clickX, clickY, zone);
          sfxCall('hit', round.combo);
        }
      } else {
        recordHit(round, reaction, clickX, clickY, zone);
        sfxCall('hit', round.combo);
      }
      removeTargetEl(el);
      renderHud(elapsed);
    }

    // Single requestAnimationFrame loop. Reset = cancel the old loop
    // first, then start a new one (~1 frame, well under the 1s budget).
    function loop(now) {
      if (!round) return;
      lastTickAt = now;
      const elapsed = now - roundStartPerf;
      if (elapsed >= ROUND_MS) { endRound(); return; }
      const phase = roundPhase(elapsed);
      if (phase !== currentPhase) {
        currentPhase = phase;
        setPhaseBadge(phase);
        if (phase === 'overdrive') sfxCall('overdrive');
      }
      if (now >= nextSpawnAt) {
        spawnOne();
        nextSpawnAt = now + spawnInterval(elapsed);
      }
      if (now - lastHudAt >= 100) {
        renderHud(elapsed);
        lastHudAt = now;
      }
      rafId = window.requestAnimationFrame(loop);
    }

    // Watchdog: requestAnimationFrame stops entirely while the tab is
    // hidden (e.g. the leaderboard is the focused tab on the same
    // machine). The interval still fires (throttled to ~1s), so a
    // hidden round keeps advancing coarsely and still ends on time.
    // When the tab is visible, rAF ticks every frame and this never fires.
    window.setInterval(function () {
      if (!round) return;
      const now = window.performance.now();
      if (now - lastTickAt > 750) loop(now);
    }, 500);

    function startRound(selectedMode) {
      // Cancel any previous loop before starting a new one.
      if (rafId) { window.cancelAnimationFrame(rafId); rafId = null; }
      window.clearTimeout(attractTimer);
      document.body.classList.remove('attract-live');
      mode = selectedMode;
      const seedParam = params.get('seed');
      const seed = seedParam
        ? (parseInt(seedParam, 10) || 0)
        : (mode === 'daily' ? dateSeed(new Date()) : (Math.random() * 0x7fffffff) | 0);
      round = createRound(seed);
      round.startedAt = Date.now();
      roundStartPerf = window.performance.now();
      spawnState = { sinceChain: 0, chainEvery: nextChainEvery(round.rng) };
      currentPhase = 'onboarding';
      setPhaseBadge('onboarding');
      field.innerHTML = '';
      liveTargets = [];
      show('game');
      renderHud(0);
      nextSpawnAt = roundStartPerf + 250;
      lastHudAt = 0;
      lastTickAt = roundStartPerf;
      sfxCall('start');
      rafId = window.requestAnimationFrame(loop);
    }

    function endRound() {
      if (rafId) { window.cancelAnimationFrame(rafId); rafId = null; }
      clearTargets();
      round.endedAt = Date.now();
      const s = summarize(round);
      // Debug/test handle for the bot sweep: full per-hit log + chain
      // stats + the live config (lets the sweep verify which config ran).
      try {
        window.__skyflickLast = {
          summary: s,
          reactions: round.reactions.slice(),
          hitLog: round.hitLog.slice(),
          chainAttempts: round.chainAttempts,
          chainCompleted: round.chainCompleted,
          seed: round.seed,
          config: currentConfig(),
        };
      } catch (e) {}
      const today = utcDateStr(new Date());
      let streakNote = '';
      if (mode === 'daily') {
        const rec = loadDaily() || { streak: 0, lastPlayed: null, best: 0 };
        const streak = dailyStreak(rec, today);
        saveDaily({ streak: streak, lastPlayed: today, best: Math.max(rec.best || 0, s.score) });
        streakNote = ' · 🔥 ' + streak + '-day streak';
      }
      sfxCall('end');
      endTitle.textContent = mode === 'daily' ? 'Daily challenge complete!' : 'Round complete!';
      endStats.innerHTML =
        '<div class="big-score">' + s.score + ' pts</div>' +
        '<div>Accuracy ' + s.accuracy + '% · ' + s.hits + ' hits / ' + s.misses + ' misses</div>' +
        '<div>Avg reaction ' + s.avgReactionMs + ' ms · best ' + s.bestReactionMs + ' ms</div>' +
        '<div>Best combo x' + s.bestCombo + ' · longest flick ' + s.maxFlickPx + ' px' + streakNote + '</div>' +
        '<div>Bullseyes ' + s.coreHits + ' · decoys hit ' + s.decoyHits +
        (s.chainBonus > 0 ? ' · chain bonus +' + s.chainBonus + ' pts' : '') + '</div>';
      // Save to the local leaderboard (also notifies the second screen).
      const entry = {
        name: BOOTH ? 'BOOTH' : ((nameInput.value || 'YOU').toUpperCase().slice(0, 10) || 'YOU'),
        score: s.score, avgReactionMs: s.avgReactionMs,
        bestCombo: s.bestCombo, mode: mode, date: today,
      };
      saveScores(leaderboardInsert(loadScores(), entry));
      renderBoard();
      show('end');
      if (BOOTH) {
        let n = 15;
        const note = $('booth-reset-note');
        const boothCountdown = window.setInterval(function () {
          n -= 1;
          if (note) note.textContent = 'Next player in ' + n + 's… (tap anywhere to play now)';
          if (n <= 0) { window.clearInterval(boothCountdown); show('attract'); }
        }, 1000);
      }
      round = null;
    }

    field.addEventListener('click', function () {
      // Clicked empty field = a miss (combo resets).
      if (round) { recordMiss(round); sfxCall('miss'); renderHud(window.performance.now() - roundStartPerf); }
    });

    $('btn-daily').addEventListener('click', function () { startRound('daily'); });
    $('btn-practice').addEventListener('click', function () { startRound('practice'); });
    $('btn-again').addEventListener('click', function () { startRound(mode); });
    $('btn-menu').addEventListener('click', function () { show('attract'); });
    if (BOOTH && boothTag) boothTag.classList.remove('hidden');
    if (BOOTH) {
      document.body.classList.add('booth');
      $('screen-attract').addEventListener('click', function () {
        startRound('daily');
      });
    }
    if (saveRow && BOOTH) saveRow.classList.add('hidden');
    renderBoard();
    show('attract');
  })();
}

/* ---------------- Node exports (tests) ---------------- */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ROUND_MS: ROUND_MS,
    SPAWN_START_MS: SPAWN_START_MS, SPAWN_END_MS: SPAWN_END_MS,
    TARGET_TTL_START_MS: TARGET_TTL_START_MS, TARGET_TTL_END_MS: TARGET_TTL_END_MS,
    TARGET_MIN_PX: TARGET_MIN_PX, TARGET_MAX_PX: TARGET_MAX_PX,
    MAX_TARGETS: MAX_TARGETS, BASE_POINTS: BASE_POINTS,
    LEADERBOARD_MAX: LEADERBOARD_MAX,
    SPEED_FAST_MS: SPEED_FAST_MS,
    CHAIN_LENGTH: CHAIN_LENGTH, CHAIN_DEADLINE_MS: CHAIN_DEADLINE_MS,
    CHAIN_RADIUS_PX: CHAIN_RADIUS_PX, CHAIN_BONUS_MULT: CHAIN_BONUS_MULT,
    CHAIN_EVERY_MIN: CHAIN_EVERY_MIN, CHAIN_EVERY_MAX: CHAIN_EVERY_MAX,
    CHAIN_GATE_HITS: CHAIN_GATE_HITS, CHAIN_CUTOFF_MS: CHAIN_CUTOFF_MS,
    DECOY_PENALTY_POINTS: DECOY_PENALTY_POINTS,
    DECOY_BREAKS_STREAK: DECOY_BREAKS_STREAK, DECOY_MAX_ALIVE: DECOY_MAX_ALIVE,
    TOTAL_CAP_MULT: TOTAL_CAP_MULT,
    ESCALATION_START_MS: ESCALATION_START_MS, OVERDRIVE_START_MS: OVERDRIVE_START_MS,
    ATTRACT_IDLE_MS: ATTRACT_IDLE_MS,
    SCORES_KEY: SCORES_KEY, DAILY_KEY: DAILY_KEY, BOARD_CHANNEL: BOARD_CHANNEL,
    applyConfig: applyConfig, currentConfig: currentConfig,
    nextChainEvery: nextChainEvery,
    mulberry32: mulberry32, dateSeed: dateSeed,
    utcDateStr: utcDateStr, addDaysStr: addDaysStr,
    clamp: clamp, lerp: lerp,
    spawnInterval: spawnInterval, targetTTL: targetTTL, roundPhase: roundPhase,
    targetSize: targetSize, spawnPosition: spawnPosition, makeTarget: makeTarget,
    zoneMultiplier: zoneMultiplier, speedMultiplier: speedMultiplier,
    streakMultiplier: streakMultiplier, hitScore: hitScore,
    flickDistance: flickDistance,
    coreRadiusRatio: coreRadiusRatio, hitZone: hitZone,
    decoyChance: decoyChance, createChain: createChain, planSpawn: planSpawn,
    createRound: createRound, recordHit: recordHit,
    recordDecoyHit: recordDecoyHit, recordMiss: recordMiss,
    recordChainHit: recordChainHit,
    accuracy: accuracy, avgReaction: avgReaction, bestReaction: bestReaction,
    maxFlick: maxFlick, summarize: summarize,
    leaderboardInsert: leaderboardInsert, dailyStreak: dailyStreak,
    hitFrequency: hitFrequency, chainFrequencies: chainFrequencies,
    decoyFrequency: decoyFrequency, createSfx: createSfx,
  };
}
