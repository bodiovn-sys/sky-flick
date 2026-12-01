// Bot sweep — Phase 2 measurement protocol (D015).
// Runs the unified protocol: 4 bot levels (100/300/450/600ms) x N seeds
// (default 10: 2026-12-01..2026-12-10) x 60s real-time rounds in headless
// Chrome, with a named tuning config injected via ?cfg= and a forced daily
// seed via ?seed=. CONCURRENCY MODEL (lesson learned 30/11, see
// docs/FAILURE_LOG.md F-01): ONE Chrome instance per worker, each with
// its own user-data-dir and CDP port. Multiple targets in ONE Chrome
// leave all but the active tab visibilityState=hidden, Chrome throttles
// rAF there, and scores become incomparable (same level 100ms scored
// 62k on one seed and 115k on another). With one tab per Chrome the page
// is visible and rAF runs at full rate; any run that still reports
// hidden is retried once, then recorded as an error — never silently
// accepted into the criteria.
//
//   node tests/bot-sweep.mjs --config A --out tests/results/run-A.json
//   node tests/bot-sweep.mjs --config C-deadline45 --bot chain-delay \
//        --levels 450 --out tests/results/run-C-deadline45.json
//   node tests/bot-sweep.mjs --config D-pen0 --bot careless10 \
//        --levels 450 --out tests/results/run-D-pen0.json
//
// Config presets live here (not in game.js): the shipped game only parses
// a generic ?cfg= JSON, so no experiment config ships in the game.
//   O   baseline (Phase 1 defaults, no override)
//   A   Gemini-flatten: streak 20/2.5, 30/3.0 (D002 working value)
//   B   GPT-cap: GPT tiers + zone 1.35 + speed 1.15/<450ms + total cap
//       2.0x + chain 1.25x/4.5s/38px/every 8 (expected FAIL C3 —
//       measured to confirm AI-SYNTHESIS-ROUND1 §3.2, not to adopt)
//   C-* chain variants on top of A (D023), D-* decoy variants on A (D025),
//   A-core36 / A-core41 (D024), A-speed450 (D022: 1.15/<450ms on A).
// Bot modes (--bot):
//   plain        fixed delay, outerFrac 0.3, avoids decoys, chain in DOM order
//   chain-delay  plain + 300-500ms between chain clicks (D023)
//   chain-delay-fast  chain-delay with 150-250ms gaps (clustered taps)
//   careless5/10 plain + clicks decoys with p=0.05 / 0.10 (D025)
//   jitter       delay ~ N(450,100)ms clamped [50,1200] (D022)
// Output: one JSON file with meta + per-run rows + criteria C1/C2/C3.
'use strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME = process.env.CHROME_BIN ||
  path.join(process.env.HOME, 'workspace/chrome/install/opt/google/chrome/chrome');
const GAME_PORT = 4173;
const CDP_PORT = 9222;
const GAME_BASE = `http://127.0.0.1:${GAME_PORT}/`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function arg(name, def) {
  const i = process.argv.indexOf('--' + name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : def;
}
function hasArg(name) { return process.argv.includes('--' + name); }

const CONFIGS = {
  O: {},
  A: { streakTiers: [[30, 3.0], [20, 2.5], [10, 2.0], [5, 1.5], [0, 1.0]] },
  B: {
    streakTiers: [[20, 1.6], [14, 1.4], [8, 1.25], [4, 1.15], [0, 1.0]],
    zoneCore: 1.35, speedFastMs: 450, speedMult: 1.15, totalCapMult: 2.0,
    chainBonusMult: 1.25, chainDeadlineMs: 4500, chainRadiusPx: 38,
    chainEveryMin: 8, chainEveryMax: 8,
  },
  'A-speed450': {
    streakTiers: [[30, 3.0], [20, 2.5], [10, 2.0], [5, 1.5], [0, 1.0]],
    speedFastMs: 450, speedMult: 1.15,
  },
  'A-core36': {
    streakTiers: [[30, 3.0], [20, 2.5], [10, 2.0], [5, 1.5], [0, 1.0]],
    coreStart: 0.36,
  },
  'A-core41': {
    streakTiers: [[30, 3.0], [20, 2.5], [10, 2.0], [5, 1.5], [0, 1.0]],
    coreStart: 0.41,
  },
  'C-deadline35': {
    streakTiers: [[30, 3.0], [20, 2.5], [10, 2.0], [5, 1.5], [0, 1.0]],
    chainDeadlineMs: 3500,
  },
  'C-deadline45': {
    streakTiers: [[30, 3.0], [20, 2.5], [10, 2.0], [5, 1.5], [0, 1.0]],
    chainDeadlineMs: 4500,
  },
  'C-radius36': {
    streakTiers: [[30, 3.0], [20, 2.5], [10, 2.0], [5, 1.5], [0, 1.0]],
    chainRadiusPx: 36,
  },
  'C-radius38': {
    streakTiers: [[30, 3.0], [20, 2.5], [10, 2.0], [5, 1.5], [0, 1.0]],
    chainRadiusPx: 38,
  },
  'C-freq45': {
    streakTiers: [[30, 3.0], [20, 2.5], [10, 2.0], [5, 1.5], [0, 1.0]],
    chainEveryMin: 4, chainEveryMax: 5,
  },
  'C-freq8': {
    streakTiers: [[30, 3.0], [20, 2.5], [10, 2.0], [5, 1.5], [0, 1.0]],
    chainEveryMin: 8, chainEveryMax: 8,
  },
  'C-gate': {
    streakTiers: [[30, 3.0], [20, 2.5], [10, 2.0], [5, 1.5], [0, 1.0]],
    chainGateHits: 5, chainCutoffMs: 45000,
  },
  'D-pen0': {
    streakTiers: [[30, 3.0], [20, 2.5], [10, 2.0], [5, 1.5], [0, 1.0]],
    decoyPenalty: 0, decoyBreaksStreak: true,
  },
  'D-pen200': {
    streakTiers: [[30, 3.0], [20, 2.5], [10, 2.0], [5, 1.5], [0, 1.0]],
    decoyPenalty: 200, decoyBreaksStreak: false,
  },
  'D-cap1': {
    streakTiers: [[30, 3.0], [20, 2.5], [10, 2.0], [5, 1.5], [0, 1.0]],
    decoyMaxAlive: 1,
  },
  'D-cap2': {
    streakTiers: [[30, 3.0], [20, 2.5], [10, 2.0], [5, 1.5], [0, 1.0]],
    decoyMaxAlive: 2,
  },
};

const configName = arg('config', 'O');
if (!Object.prototype.hasOwnProperty.call(CONFIGS, configName)) {
  console.error('Unknown config: ' + configName + ' (known: ' + Object.keys(CONFIGS).join(', ') + ')');
  process.exit(2);
}
const config = CONFIGS[configName];
const levels = arg('levels', '100,300,450,600').split(',').map((s) => parseInt(s, 10));
const seedFrom = parseInt(arg('seed-from', '20261201'), 10);
const seedCount = parseInt(arg('seed-count', '10'), 10);
const seeds = [];
for (let i = 0; i < seedCount; i++) {
  const d = new Date(Date.UTC(2026, 11, 1 + i)); // 2026-12-01 + i days
  seeds.push(d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate());
}
const botMode = arg('bot', 'plain');
const concurrency = parseInt(arg('concurrency', '3'), 10);
const outPath = arg('out', `tests/results/run-${configName}-${botMode}.json`);
const outerFrac = parseFloat(arg('outer', '0.3'));

let msgId = 0;
const pending = new Map();
function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  };
  return new Promise((resolve, reject) => {
    ws.onopen = () => resolve(ws);
    ws.onerror = () => reject(new Error('WS error'));
  });
}
function send(ws, method, params) {
  return new Promise((resolve) => {
    const id = ++msgId;
    pending.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params: params || {} }));
  });
}
async function evalJs(ws, expr) {
  const r = await send(ws, 'Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.result && r.result.exceptionDetails) return 'EVAL-EX: ' + JSON.stringify(r.result.exceptionDetails).slice(0, 300);
  return r.result && r.result.result ? r.result.result.value : undefined;
}
async function newTarget(port) {
  const res = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' });
  return res.json();
}
async function closeTarget(port, id) {
  try { await fetch(`http://127.0.0.1:${port}/json/close/${id}`); } catch (e) {}
}

// In-page bot. Runs on a 50ms scan: every unseen target gets a click
// scheduled after the bot's reaction delay. Modes:
//  plain: fixed delay; chain-delay: 300-500ms between chain clicks;
//  careless5/10: decoys clicked with p; jitter: delay ~ N(450,100).
function botScript(delayMs, mode) {
  return `
    window.__botStats = { seen: 0, clicked: 0, decoysSeen: 0, chainSeen: 0, decoysClicked: 0, chainClicked: 0 };
    window.__botDelay = ${delayMs};
    window.__botOuter = ${outerFrac};
    window.__botMode = ${JSON.stringify(mode)};
    window.__botLastChainAt = 0;
    function __botGauss(mean, sd) {
      var u = 0, v = 0;
      while (u === 0) u = Math.random();
      while (v === 0) v = Math.random();
      return mean + sd * Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    }
    function __botDelayFor(isChain) {
      var d = window.__botDelay;
      if (window.__botMode === 'jitter') d = Math.max(50, Math.min(1200, Math.round(__botGauss(450, 100))));
      return d;
    }
    window.__botTimer = setInterval(function () {
      document.querySelectorAll('#field .target').forEach(function (el) {
        if (el.__botSeen) return; el.__botSeen = true;
        var isDecoy = el.classList.contains('decoy');
        var isChain = el.classList.contains('chain');
        if (isDecoy) {
          window.__botStats.decoysSeen++;
          var p = window.__botMode === 'careless10' ? 0.10 : window.__botMode === 'careless5' ? 0.05 : 0;
          if (Math.random() >= p) return; // avoid the decoy
        }
        if (isChain) window.__botStats.chainSeen++;
        window.__botStats.seen++;
        var d = __botDelayFor(isChain);
        // Chain-delay gap is enforced at FIRE time, not schedule time:
        // the 3 targets of one chain spawn together and are scanned in
        // the same 50ms interval, so a schedule-time gap never separates
        // them (F-02: the first version measured plain-bot behaviour).
        // Each chain click waits until lastChainClick + gap.
        // Two gap models: 'chain-delay' 300-500ms (spec §6.3) and
        // 'chain-delay-fast' 150-250ms (clustered-tap model — the 3
        // targets sit within 34px, so a human hand taps them much
        // faster than 300-500ms apart; see F-02 for why both are run).
        var chainGap = 0;
        if (isChain && window.__botMode === 'chain-delay') chainGap = 300 + Math.random() * 200;
        if (isChain && window.__botMode === 'chain-delay-fast') chainGap = 150 + Math.random() * 100;
        var fire = function () {
          if (!el.isConnected) return;
          if (chainGap > 0) {
            var wait = (window.__botLastChainAt + chainGap) - performance.now();
            if (wait > 0) { setTimeout(fire, wait); return; }
          }
          var r = el.getBoundingClientRect();
          var fr = document.getElementById('field').getBoundingClientRect();
          var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
          if (Math.random() < window.__botOuter) {
            var ang = Math.random() * Math.PI * 2;
            cx += Math.cos(ang) * r.width * 0.4; cy += Math.sin(ang) * r.height * 0.4;
          }
          el.dispatchEvent(new MouseEvent('click', { clientX: cx, clientY: cy, bubbles: true }));
          window.__botStats.clicked++;
          if (isDecoy) window.__botStats.decoysClicked++;
          if (isChain) { window.__botStats.chainClicked++; window.__botLastChainAt = performance.now(); }
        };
        setTimeout(fire, d);
      });
    }, 50);
    'bot-armed';
  `;
}

async function runOne(level, seed, cdpPort) {
  const started = Date.now();
  const cfgParam = Object.keys(config).length ? '&cfg=' + encodeURIComponent(JSON.stringify(config)) : '';
  const url = GAME_BASE + '?seed=' + seed + cfgParam;
  const t = await newTarget(cdpPort);
  const ws = await connect(t.webSocketDebuggerUrl);
  try {
    await send(ws, 'Runtime.enable');
    await send(ws, 'Page.enable');
    await send(ws, 'Page.navigate', { url });
    await sleep(2500);
    await send(ws, 'Page.bringToFront');
    await evalJs(ws, 'localStorage.clear(); "cleared"');
    await evalJs(ws, botScript(level, botMode));
    await evalJs(ws, `document.getElementById('btn-daily').click()`);
    let ended = false;
    for (let i = 0; i < 55; i++) {
      await sleep(2000);
      ended = await evalJs(ws, `!document.getElementById('screen-end').classList.contains('hidden')`);
      if (ended) break;
    }
    const last = await evalJs(ws, 'JSON.stringify(window.__skyflickLast || null)');
    const botStats = await evalJs(ws, 'JSON.stringify(window.__botStats || {})');
    const vis = await evalJs(ws, 'document.visibilityState');
    const endText = await evalJs(ws, `document.getElementById('end-stats').innerText`);
    const parsed = last && last !== 'null' ? JSON.parse(last) : null;
    const bot = JSON.parse(botStats || '{}');
    if (!parsed) return { level, seed, ended, error: 'no __skyflickLast (round did not finish?)', visibility: vis, bot };
    if (vis !== 'visible') return { level, seed, ended, error: 'hidden-tab (visibility=' + vis + ')', visibility: vis, bot };
    const s = parsed.summary;
    const hits = parsed.hitLog || [];
    const mean = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
    const early = hits.slice(0, 10).map((h) => h.points);
    const late = hits.slice(30, 140).map((h) => h.points);
    // Config actually applied in the page must match what was requested.
    const cfgMismatch = Object.keys(config).length
      ? JSON.stringify(parsed.config) !== JSON.stringify(Object.assign({
          zoneCore: 1.5, speedFastMs: 350, speedMult: 1.3,
          streakTiers: [[30, 4.0], [20, 3.0], [10, 2.0], [5, 1.5], [0, 1.0]],
          totalCapMult: 0, coreStart: 0.5, chainDeadlineMs: 3200,
          chainRadiusPx: 34, chainBonusMult: 1.5, chainEveryMin: 3,
          chainEveryMax: 4, chainGateHits: 0, chainCutoffMs: 0,
          decoyPenalty: 50, decoyBreaksStreak: true, decoyMaxAlive: 0,
        }, config))
      : false;
    return {
      level, seed, ended, visibility: vis,
      durationMs: Date.now() - started,
      score: s.score, hits: s.hits, misses: s.misses, shots: s.shots,
      accuracy: s.accuracy, avgReactionMs: s.avgReactionMs,
      bestReactionMs: s.bestReactionMs, bestCombo: s.bestCombo,
      maxFlickPx: s.maxFlickPx, coreHits: s.coreHits,
      coreHitRate: s.hits ? +(s.coreHits / s.hits).toFixed(3) : 0,
      speedBonusFrac350: hits.length ? +(hits.filter((h) => h.reaction < 350).length / hits.length).toFixed(3) : 0,
      speedBonusFrac450: hits.length ? +(hits.filter((h) => h.reaction < 450).length / hits.length).toFixed(3) : 0,
      chainAttempts: parsed.chainAttempts, chainCompleted: parsed.chainCompleted,
      chainRate: parsed.chainAttempts ? +(parsed.chainCompleted / parsed.chainAttempts).toFixed(3) : null,
      chainBonus: s.chainBonus,
      chainBonusShare: s.score ? +(s.chainBonus / s.score).toFixed(3) : 0,
      decoyHits: s.decoyHits, decoysSeen: bot.decoysSeen, decoysClicked: bot.decoysClicked,
      chainSeen: bot.chainSeen, seen: bot.seen, clicked: bot.clicked,
      c3: (early.length >= 10 && late.length > 0) ? +(mean(late) / mean(early)).toFixed(3) : null,
      cfgMismatch, endScreen: (endText || '').replace(/\n/g, ' | '),
    };
  } finally {
    try { ws.close(); } catch (e) {}
    await closeTarget(cdpPort, t.id);
  }
}

// One attempt, plus one retry when the failure is a hidden tab (the only
// retryable failure — a throttled run's numbers are meaningless).
async function runOneRetry(level, seed, cdpPort) {
  const r = await runOne(level, seed, cdpPort);
  if (r.error && String(r.error).startsWith('hidden-tab')) {
    console.log(`  retry hidden-tab level=${level} seed=${seed}`);
    return runOne(level, seed, cdpPort);
  }
  return r;
}

function median(arr) {
  if (!arr.length) return null;
  const a = arr.slice().sort((x, y) => x - y);
  const m = a.length >> 1;
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}
function percentile(arr, p) {
  if (!arr.length) return null;
  const a = arr.slice().sort((x, y) => x - y);
  return a[Math.min(a.length - 1, Math.floor(p * a.length))];
}

function criteria(runs) {
  const byLevel = {};
  for (const r of runs) {
    if (r.error) continue;
    (byLevel[r.level] = byLevel[r.level] || []).push(r);
  }
  const med = {};
  for (const lv of Object.keys(byLevel)) med[lv] = median(byLevel[lv].map((r) => r.score));
  const all = runs.filter((r) => !r.error).map((r) => r.score);
  const c3vals = runs.filter((r) => r.c3 !== null && r.c3 !== undefined).map((r) => r.c3);
  const out = {
    runs: runs.length, errors: runs.filter((r) => r.error).length,
    medianByLevel: med,
    c1_fastSlow: (med[100] != null && med[600] != null) ? +(med[100] / med[600]).toFixed(2) : null,
    c1_verdict: null,
    c2_top10OverMedian: all.length ? +(percentile(all, 0.9) / median(all)).toFixed(2) : null,
    c2_verdict: null,
    c3_median: c3vals.length ? +median(c3vals).toFixed(2) : null,
    c3_verdict: null,
    fastMedium: (med[100] != null && med[450] != null) ? +(med[100] / med[450]).toFixed(2) : null,
    casualCoreHitRate: byLevel[450] ? +median(byLevel[450].map((r) => r.coreHitRate)).toFixed(3) : null,
    casualChainRate: byLevel[450] ? median(byLevel[450].map((r) => r.chainRate).filter((v) => v !== null)) : null,
    casualSpeedBonus350: byLevel[450] ? +median(byLevel[450].map((r) => r.speedBonusFrac350)).toFixed(3) : null,
    casualSpeedBonus450: byLevel[450] ? +median(byLevel[450].map((r) => r.speedBonusFrac450)).toFixed(3) : null,
  };
  if (out.c1_fastSlow !== null) out.c1_verdict = (out.c1_fastSlow >= 3 && out.c1_fastSlow <= 10) ? 'PASS' : 'FAIL';
  if (out.c2_top10OverMedian !== null) out.c2_verdict = out.c2_top10OverMedian <= 2.5 ? 'PASS' : 'FAIL';
  if (out.c3_median !== null) out.c3_verdict = out.c3_median >= 1.5 ? 'PASS' : 'FAIL';
  return out;
}

async function chromeUp(port) {
  try {
    const res = await fetch(`http://127.0.0.1:${port}/json/version`);
    return res.ok;
  } catch (e) { return false; }
}
async function serverUp() {
  try {
    const res = await fetch(GAME_BASE, { method: 'HEAD' });
    return res.ok;
  } catch (e) { return false; }
}
function launchChrome(port, tag) {
  const userData = `/tmp/skyflick-chrome-${process.pid}-${tag}`;
  return spawn(CHROME, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
    '--mute-audio', '--no-first-run', '--no-default-browser-check',
    '--disable-background-timer-throttling', '--disable-renderer-backgrounding',
    '--disable-backgrounding-occluded-windows',
    '--window-size=1280,800',
    `--user-data-dir=${userData}`,
    `--remote-debugging-port=${port}`, 'about:blank',
  ], { stdio: 'ignore', detached: true, env: Object.assign({}, process.env, { HOME: '/tmp' }) });
}

async function main() {
  const jobs = [];
  for (const level of levels) for (const seed of seeds) jobs.push({ level, seed });
  console.log(`sweep config=${configName} bot=${botMode} levels=[${levels}] seeds=${seeds[0]}..${seeds[seeds.length - 1]} jobs=${jobs.length} conc=${concurrency} out=${outPath}`);

  let serverProc = null;
  if (!(await serverUp())) {
    serverProc = spawn('python3', ['-m', 'http.server', String(GAME_PORT), '--bind', '127.0.0.1'],
      { cwd: path.join(process.env.HOME, 'workspace/cloud9'), stdio: 'ignore', detached: true });
    for (let i = 0; i < 20 && !(await serverUp()); i++) await sleep(500);
    console.log('game server started on :' + GAME_PORT);
  }

  const results = [];
  let done = 0;
  const queue = jobs.slice();
  async function worker(wi) {
    const port = CDP_PORT + wi;
    const chromeProc = launchChrome(port, 'w' + wi);
    for (let i = 0; i < 30 && !(await chromeUp(port)); i++) await sleep(500);
    try {
      while (queue.length) {
        const job = queue.shift();
        try {
          const r = await runOneRetry(job.level, job.seed, port);
          results.push(r);
          done++;
          console.log(`[${done}/${jobs.length}] level=${job.level} seed=${job.seed} score=${r.score !== undefined ? r.score : 'ERR'} ended=${r.ended} vis=${r.visibility}${r.error ? ' ERR=' + r.error : ''}${r.cfgMismatch ? ' CFG-MISMATCH!' : ''}`);
        } catch (e) {
          results.push({ level: job.level, seed: job.seed, error: String(e && e.message || e) });
          done++;
          console.log(`[${done}/${jobs.length}] level=${job.level} seed=${job.seed} ERROR ${e && e.message}`);
        }
      }
    } finally {
      try { process.kill(-chromeProc.pid, 'SIGTERM'); } catch (e) {}
    }
  }
  const workers = [];
  for (let i = 0; i < Math.min(concurrency, jobs.length); i++) workers.push(worker(i));
  await Promise.all(workers);

  const crit = criteria(results);
  // Determinism check: same seed should spawn the same counts across levels
  // (uncapped configs). Compare seen+chainSeen+decoysSeen per seed.
  const detWarn = [];
  for (const seed of seeds) {
    const rows = results.filter((r) => r.seed === seed && !r.error);
    const keys = new Set(rows.map((r) => `${r.seen}/${r.chainSeen}/${r.decoysSeen}`));
    if (keys.size > 1) detWarn.push({ seed, variants: [...keys] });
  }
  const out = {
    meta: {
      config: configName, overrides: config, bot: botMode, outerFrac,
      levels, seeds, concurrency, startedAt: new Date().toISOString(),
      gameUrl: GAME_BASE, windowSize: '1280x800',
    },
    criteria: crit,
    determinismWarnings: detWarn,
    runs: results,
  };
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(out, null, 1));
  console.log('CRITERIA ' + JSON.stringify(crit));
  if (detWarn.length) console.log('DETERMINISM WARNINGS ' + JSON.stringify(detWarn));
  console.log('wrote ' + outPath);

  if (serverProc) { try { process.kill(-serverProc.pid, 'SIGTERM'); } catch (e) {} }
  process.exit(0);
}
main().catch((e) => { console.error('SWEEP ERROR: ' + (e && e.stack || e)); process.exit(2); });
