// Cross-config sweep analysis (Phase 2).
// Reads one or more tests/results/run-*.json files and prints a comparison
// table: median score per level, C1/C2/C3 verdicts, Casual core-hit rate,
// chain completion rate, speed-bonus fractions, and (for careless runs)
// score loss vs the clean baseline at the same level/seed.
// Usage:
//   node tests/analyze-sweeps.mjs tests/results/run-O.json tests/results/run-A.json
//   node tests/analyze-sweeps.mjs tests/results/run-*.json
'use strict';
import fs from 'node:fs';

function median(arr) {
  const a = arr.filter((v) => v !== null && v !== undefined).sort((x, y) => x - y);
  if (!a.length) return null;
  const m = a.length >> 1;
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}
function mean(arr) {
  const a = arr.filter((v) => v !== null && v !== undefined);
  return a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
}
function fmt(v, d) {
  return v === null || v === undefined || Number.isNaN(v) ? '-' : (+v).toFixed(d === undefined ? 2 : d);
}

const files = process.argv.slice(2);
if (!files.length) {
  console.error('usage: node tests/analyze-sweeps.mjs <run-*.json...>');
  process.exit(2);
}
const sets = files.map((f) => ({ file: f, data: JSON.parse(fs.readFileSync(f, 'utf8')) }));

// Baseline for careless-loss: the clean (plain-bot) run at the same level+seed
// on the ADOPTED config A only. (F-03: the first version pooled every plain
// set, so run-O overwrote run-A for the same level/seed key and losses came
// out 22-27% instead of the true 0.2-7.8%.)
const cleanByKey = new Map();
for (const s of sets) {
  if (s.data.meta.bot !== 'plain' || s.data.meta.config !== 'A') continue;
  for (const r of s.data.runs) {
    if (!r.error) cleanByKey.set(`${r.level}/${r.seed}`, r.score);
  }
}

console.log('config           bot         runs  err  med100   med300   med450   med600   C1     C2     C3     F/M    core@450 chain@450 spd350 spd450');
for (const s of sets) {
  const d = s.data;
  const runs = d.runs.filter((r) => !r.error);
  const byLevel = (lv) => runs.filter((r) => r.level === lv);
  const med = (lv) => median(byLevel(lv).map((r) => r.score));
  const c = d.criteria;
  const row = [
    (d.meta.config + '                    ').slice(0, 16),
    (d.meta.bot + '            ').slice(0, 12),
    String(runs.length).padStart(4),
    String(d.runs.length - runs.length).padStart(4),
    String(med(100) === null ? '-' : Math.round(med(100))).padStart(8),
    String(med(300) === null ? '-' : Math.round(med(300))).padStart(8),
    String(med(450) === null ? '-' : Math.round(med(450))).padStart(8),
    String(med(600) === null ? '-' : Math.round(med(600))).padStart(8),
    (fmt(c.c1_fastSlow) + ' ' + (c.c1_verdict || '')).padStart(7),
    (fmt(c.c2_top10OverMedian) + ' ' + (c.c2_verdict || '')).padStart(7),
    (fmt(c.c3_median) + ' ' + (c.c3_verdict || '')).padStart(7),
    fmt(c.fastMedium).padStart(6),
    fmt(c.casualCoreHitRate, 3).padStart(8),
    fmt(c.casualChainRate, 3).padStart(9),
    fmt(c.casualSpeedBonus350, 3).padStart(6),
    fmt(c.casualSpeedBonus450, 3).padStart(6),
  ].join(' ');
  console.log(row);
  if (d.determinismWarnings && d.determinismWarnings.length) {
    console.log('  !! determinism warnings: ' + JSON.stringify(d.determinismWarnings));
  }
  const mism = d.runs.filter((r) => r.cfgMismatch);
  if (mism.length) console.log('  !! cfgMismatch runs: ' + mism.length);
  const errs = d.runs.filter((r) => r.error);
  if (errs.length) console.log('  !! errors: ' + errs.map((r) => `${r.level}/${r.seed}:${r.error}`).join('; '));
}

// Careless loss: per (level, seed) score vs the clean plain-bot run.
for (const s of sets) {
  const d = s.data;
  if (!d.meta.bot.startsWith('careless')) continue;
  const losses = [];
  for (const r of d.runs) {
    if (r.error) continue;
    const base = cleanByKey.get(`${r.level}/${r.seed}`);
    if (base) losses.push(1 - r.score / base);
  }
  if (losses.length) {
    console.log(`${d.meta.config} ${d.meta.bot}: careless loss vs clean plain bot — median ${(median(losses) * 100).toFixed(1)}% (n=${losses.length}, mean ${(mean(losses) * 100).toFixed(1)}%) — D025 band is 5–15%`);
  }
}
// Chain completion at Casual for chain-delay runs (D023 band 40–55%).
for (const s of sets) {
  const d = s.data;
  if (d.meta.bot !== 'chain-delay') continue;
  const rows = d.runs.filter((r) => !r.error && r.level === 450);
  if (rows.length) {
    console.log(`${d.meta.config} chain-delay Casual: chainRate median ${fmt(median(rows.map((r) => r.chainRate)), 3)} (n=${rows.length}) — D023 band 40–55%`);
  }
}
