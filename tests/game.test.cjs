'use strict';
// Tests for the pure logic in game.js (no DOM needed).
// Run: npm test   (node --test tests/)
// Scoring (Phase 1): HitScore = 100 x ZoneMult (core 1.5 / outer 1.0)
//   x SpeedMult (1.3 if reaction < 350ms) x StreakMult
//   (1.0 / 1.5 at 5 / 2.0 at 10 / 3.0 at 20 / 4.0 at 30).
const test = require('node:test');
const assert = require('node:assert/strict');
const g = require('../game.js');

test('mulberry32 is deterministic: same seed, same sequence', () => {
  const a = g.mulberry32(20261129);
  const b = g.mulberry32(20261129);
  for (let i = 0; i < 10; i++) assert.equal(a(), b());
  const c = g.mulberry32(20261130);
  assert.notEqual(a(), c());
});

test('dateSeed uses UTC: known date -> known seed', () => {
  assert.equal(g.dateSeed(new Date('2026-11-29T00:00:00Z')), 20261129);
  assert.equal(g.dateSeed(new Date('2027-01-12T23:59:59Z')), 20270112);
  assert.equal(g.utcDateStr(new Date('2026-11-29T15:00:00Z')), '2026-11-29');
  assert.equal(g.addDaysStr('2026-11-29', -1), '2026-11-28');
  assert.equal(g.addDaysStr('2026-12-31', 1), '2027-01-01');
});

test('difficulty ramps: spawns faster, targets vanish sooner', () => {
  assert.ok(g.spawnInterval(0) > g.spawnInterval(30000));
  assert.ok(g.spawnInterval(30000) > g.spawnInterval(60000));
  assert.equal(g.spawnInterval(0), g.SPAWN_START_MS);
  assert.equal(g.spawnInterval(60000), g.SPAWN_END_MS);
  assert.ok(g.targetTTL(0) > g.targetTTL(60000));
  assert.equal(g.targetTTL(60000), g.TARGET_TTL_END_MS);
});

test('makeTarget is deterministic and always inside the field', () => {
  const seq = (seed) => {
    const rng = g.mulberry32(seed);
    return [g.makeTarget(rng, 800, 500, 0), g.makeTarget(rng, 800, 500, 10000), g.makeTarget(rng, 800, 500, 30000)];
  };
  assert.deepEqual(seq(42), seq(42));
  assert.notDeepEqual(seq(42), seq(43));
  for (const t of seq(7)) {
    assert.ok(t.size >= g.TARGET_MIN_PX && t.size <= g.TARGET_MAX_PX);
    assert.ok(t.x >= 0 && t.x + t.size <= 800);
    assert.ok(t.y >= 0 && t.y + t.size <= 500);
    assert.ok(t.ttl > 0);
  }
});

/* ---- Group 1: HitScore formula (zone x speed x streak) ---- */
test('G1 scoring: HitScore = 100 x ZoneMult x SpeedMult x StreakMult', () => {
  // Multipliers in isolation.
  assert.equal(g.zoneMultiplier('core'), 1.5);
  assert.equal(g.zoneMultiplier('outer'), 1.0);
  assert.equal(g.speedMultiplier(349), 1.3);
  assert.equal(g.speedMultiplier(350), 1.0);
  assert.equal(g.streakMultiplier(0), 1.0);
  assert.equal(g.streakMultiplier(4), 1.0);
  assert.equal(g.streakMultiplier(5), 1.5);
  assert.equal(g.streakMultiplier(9), 1.5);
  assert.equal(g.streakMultiplier(10), 2.0);
  assert.equal(g.streakMultiplier(19), 2.0);
  assert.equal(g.streakMultiplier(20), 3.0);
  assert.equal(g.streakMultiplier(29), 3.0);
  assert.equal(g.streakMultiplier(30), 4.0);
  assert.equal(g.streakMultiplier(100), 4.0);
  // Combined points.
  assert.equal(g.hitScore(1, 800, 'outer'), 100);   // 100 x 1.0 x 1.0 x 1.0
  assert.equal(g.hitScore(1, 200, 'outer'), 130);   // 100 x 1.0 x 1.3 x 1.0
  assert.equal(g.hitScore(1, 200, 'core'), 195);    // 100 x 1.5 x 1.3 x 1.0
  assert.equal(g.hitScore(5, 200, 'outer'), 195);   // 100 x 1.0 x 1.3 x 1.5
  assert.equal(g.hitScore(10, 400, 'outer'), 200);  // 100 x 1.0 x 1.0 x 2.0
  assert.equal(g.hitScore(30, 100, 'core'), 780);   // 100 x 1.5 x 1.3 x 4.0
  assert.equal(g.hitScore(5, 200, 'core'), 293);    // 292.5 rounds to 293
});

/* ---- Group 2: Precision Core (shrinking bullseye) ---- */
test('G2 precision core: core shrinks across the round, zone is distance-based', () => {
  assert.equal(g.coreRadiusRatio(0), 0.5);
  assert.equal(g.coreRadiusRatio(60000), 0.30);
  assert.equal(g.coreRadiusRatio(30000), 0.4);
  const t = { x: 100, y: 100, size: 60 }; // centre (130, 130)
  // At 0s the core radius is 30 * 0.5 = 15px.
  assert.equal(g.hitZone(t, 130, 130, 0), 'core');
  assert.equal(g.hitZone(t, 140, 130, 0), 'core');   // 10px out: inside
  assert.equal(g.hitZone(t, 150, 130, 0), 'outer');  // 20px out: outside
  // At 60s the core radius is 30 * 0.30 = 9px: the same 10px tap is outer.
  assert.equal(g.hitZone(t, 140, 130, 60000), 'outer');
  assert.equal(g.hitZone(t, 135, 130, 60000), 'core');
});

/* ---- Group 3: Slipstream Chain (1-2-3, deadline, 1.5x bonus) ---- */
test('G3 chain: 3 numbered targets in a tight cluster, in-order bonus 1.5x', () => {
  const mk = (seed) => {
    const rng = g.mulberry32(seed);
    return g.createChain(rng, 800, 500, 0);
  };
  assert.deepEqual(mk(42), mk(42));
  assert.notDeepEqual(mk(42), mk(43));
  const chain = mk(7);
  assert.equal(chain.targets.length, 3);
  assert.deepEqual(chain.targets.map((t) => t.num), [1, 2, 3]);
  assert.equal(chain.deadlineMs, g.CHAIN_DEADLINE_MS);
  for (const t of chain.targets) {
    assert.ok(t.size >= g.TARGET_MIN_PX && t.size <= g.TARGET_MAX_PX);
    assert.ok(t.x >= 0 && t.x + t.size <= 800);
    assert.ok(t.y >= 0 && t.y + t.size <= 500);
  }
  // Cluster: every pair of centres within ~100px (anchor +/-34px each axis).
  const centres = chain.targets.map((t) => [t.x + t.size / 2, t.y + t.size / 2]);
  for (let i = 0; i < 3; i++) {
    for (let j = i + 1; j < 3; j++) {
      assert.ok(g.flickDistance(centres[i][0], centres[i][1], centres[j][0], centres[j][1]) <= 100);
    }
  }

  const arm = (state, ch) => {
    state.chain = {
      targets: ch.targets, deadlineMs: ch.deadlineMs, startedAt: ch.startedAt,
      nextNum: 1, points: 0,
    };
  };
  // In-order completion: 3 hits at 200ms outer = 130 each, bonus 195.
  const r = g.createRound(99);
  arm(r, chain);
  let res = g.recordChainHit(r, 1, 200, 150, 150, 'outer', 500);
  assert.equal(res.ok, true);
  assert.equal(res.completed, false);
  assert.equal(res.points, 130);
  res = g.recordChainHit(r, 2, 200, 160, 160, 'outer', 900);
  assert.equal(res.ok, true);
  res = g.recordChainHit(r, 3, 200, 170, 170, 'outer', 1300);
  assert.equal(res.ok, true);
  assert.equal(res.completed, true);
  assert.equal(res.bonus, 195); // 50% of 390
  assert.equal(r.chainBonus, 195);
  assert.equal(r.score, 585); // 390 hits + 195 bonus
  assert.equal(r.chain, null);

  // Out of order breaks the chain (no bonus, chain gone).
  const r2 = g.createRound(99);
  arm(r2, chain);
  res = g.recordChainHit(r2, 2, 200, 150, 150, 'outer', 500);
  assert.equal(res.ok, false);
  assert.equal(res.broken, true);
  assert.equal(r2.chain, null);

  // Past the deadline the chain is expired.
  const r3 = g.createRound(99);
  arm(r3, chain);
  res = g.recordChainHit(r3, 1, 200, 150, 150, 'outer', g.CHAIN_DEADLINE_MS + 1);
  assert.equal(res.ok, false);
  assert.equal(res.expired, true);
  assert.equal(r3.chain, null);

  // No active chain at all.
  const r4 = g.createRound(99);
  res = g.recordChainHit(r4, 1, 200, 150, 150, 'outer', 500);
  assert.equal(res.ok, false);
});

/* ---- Group 4: Storm Decoy (phase-gated, -50 and streak break) ---- */
test('G4 decoy: none before 15s, costs 50 and breaks the streak', () => {
  assert.equal(g.decoyChance(0), 0);
  assert.equal(g.decoyChance(14999), 0);
  assert.equal(g.decoyChance(15000), 0.15);
  assert.equal(g.decoyChance(44999), 0.15);
  assert.equal(g.decoyChance(45000), 0.25);
  assert.equal(g.decoyChance(60000), 0.25);

  const r = g.createRound(5);
  g.recordHit(r, 200, 100, 100, 'outer');
  g.recordHit(r, 200, 150, 100, 'outer');
  assert.equal(r.score, 260);
  assert.equal(r.combo, 2);
  const lost = g.recordDecoyHit(r);
  assert.equal(lost, 50);
  assert.equal(r.score, 210);
  assert.equal(r.combo, 0);
  assert.equal(r.decoyHits, 1);
  assert.equal(r.misses, 1);

  // Penalty never drives the score below zero.
  const r2 = g.createRound(5);
  g.recordHit(r2, 800, 100, 100, 'outer'); // 100 pts
  assert.equal(g.recordDecoyHit(r2), 50);
  assert.equal(g.recordDecoyHit(r2), 50);
  assert.equal(r2.score, 0);
  assert.equal(g.recordDecoyHit(r2), 0);

  // planSpawn never yields a decoy during onboarding (200 draws).
  const rng = g.mulberry32(12345);
  const st = { sinceChain: 0, chainEvery: 3 };
  for (let i = 0; i < 200; i++) {
    assert.notEqual(g.planSpawn(rng, 800, 500, 0, st).kind, 'decoy');
  }
  // ...but decoys do appear once the phase allows them.
  const rng2 = g.mulberry32(12345);
  const st2 = { sinceChain: 0, chainEvery: 3 };
  let decoys = 0;
  for (let i = 0; i < 500; i++) {
    if (g.planSpawn(rng2, 800, 500, 30000, st2).kind === 'decoy') decoys++;
  }
  assert.ok(decoys > 0);
});

/* ---- Group 5: round phases and overdrive ---- */
test('G5 phases: onboarding 0-15s, escalation 15-45s, overdrive 45-60s', () => {
  assert.equal(g.roundPhase(0), 'onboarding');
  assert.equal(g.roundPhase(14999), 'onboarding');
  assert.equal(g.roundPhase(15000), 'escalation');
  assert.equal(g.roundPhase(44999), 'escalation');
  assert.equal(g.roundPhase(45000), 'overdrive');
  assert.equal(g.roundPhase(59999), 'overdrive');
  assert.equal(g.roundPhase(60000), 'overdrive');
  assert.equal(g.ESCALATION_START_MS, 15000);
  assert.equal(g.OVERDRIVE_START_MS, 45000);
});

/* ---- Group 6: spawn planner determinism (daily seed) ---- */
test('G6 determinism: same daily seed reproduces the whole spawn sequence', () => {
  const simulate = (seed) => {
    const rng = g.mulberry32(seed);
    const st = { sinceChain: 0, chainEvery: 3 + (rng() < 0.5 ? 0 : 1) };
    const kinds = [];
    let elapsed = 0;
    while (elapsed < g.ROUND_MS) {
      const plan = g.planSpawn(rng, 800, 500, elapsed, st);
      kinds.push(plan.kind);
      if (plan.kind === 'chain') {
        for (const t of plan.chain.targets) {
          assert.ok(t.x >= 0 && t.x + t.size <= 800);
          assert.ok(t.y >= 0 && t.y + t.size <= 500);
        }
      }
      elapsed += Math.round(g.spawnInterval(elapsed));
    }
    return kinds;
  };
  const seed = g.dateSeed(new Date('2026-12-01T00:00:00Z'));
  assert.equal(seed, 20261201);
  const a = simulate(seed);
  const b = simulate(seed);
  assert.deepEqual(a, b);
  assert.ok(a.includes('chain'), 'sequence contains chains');
  assert.ok(a.includes('decoy'), 'sequence contains decoys');
  assert.ok(a.includes('target'), 'sequence contains plain targets');
  // No decoy in the first 15 seconds of the sequence.
  let elapsed = 0;
  let i = 0;
  while (elapsed < 15000) {
    assert.notEqual(a[i], 'decoy');
    elapsed += Math.round(g.spawnInterval(elapsed));
    i++;
  }
});

test('round state: hits build streak, a miss resets it, summary is consistent', () => {
  const r = g.createRound(123);
  assert.equal(g.recordHit(r, 250, 100, 100, 'outer'), 130); // 100 x 1.0 x 1.3 x 1.0
  assert.equal(g.recordHit(r, 400, 200, 100, 'core'), 150);  // 100 x 1.5 x 1.0 x 1.0
  assert.equal(r.combo, 2);
  assert.equal(r.score, 280);
  assert.equal(r.coreHits, 1);
  g.recordMiss(r);
  assert.equal(r.combo, 0);
  assert.equal(r.bestCombo, 2);
  const s = g.summarize(r);
  assert.equal(s.hits, 2);
  assert.equal(s.misses, 1);
  assert.equal(s.shots, 3);
  assert.equal(s.accuracy, 66.7);
  assert.equal(s.avgReactionMs, 325);
  assert.equal(s.bestReactionMs, 250);
  assert.equal(s.maxFlickPx, 100);
  assert.equal(s.coreHits, 1);
  assert.equal(s.decoyHits, 0);
  assert.equal(s.chainBonus, 0);
});

test('flick distance is the straight-line distance between hits', () => {
  assert.equal(g.flickDistance(0, 0, 3, 4), 5);
  assert.equal(g.flickDistance(10, 10, 10, 10), 0);
});

test('leaderboard: sorted by score desc, ties by faster avg reaction, capped at 8', () => {
  const mk = (name, score, avg) => ({ name, score, avgReactionMs: avg });
  let list = [];
  list = g.leaderboardInsert(list, mk('A', 500, 300));
  list = g.leaderboardInsert(list, mk('B', 900, 400));
  list = g.leaderboardInsert(list, mk('C', 900, 250));
  assert.deepEqual(list.map((e) => e.name), ['C', 'B', 'A']); // C wins the tie on reaction
  for (let i = 0; i < 10; i++) list = g.leaderboardInsert(list, mk('X' + i, 100 + i, 500));
  assert.equal(list.length, 8);
  assert.equal(list[0].name, 'C');
});

test('daily streak: first day 1, consecutive day +1, gap resets, same day unchanged', () => {
  assert.equal(g.dailyStreak(null, '2026-11-29'), 1);
  assert.equal(g.dailyStreak({ streak: 3, lastPlayed: '2026-11-28' }, '2026-11-29'), 4);
  assert.equal(g.dailyStreak({ streak: 3, lastPlayed: '2026-11-27' }, '2026-11-29'), 1);
  assert.equal(g.dailyStreak({ streak: 3, lastPlayed: '2026-11-29' }, '2026-11-29'), 3);
});
