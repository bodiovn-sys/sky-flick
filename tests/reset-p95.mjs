// Reset P95 measurement (D027).
// The reset path is: cancelAnimationFrame(old loop) + startRound() +
// first rAF ticks. There is no in-round reset button, so the bot
// dispatches a click on #btn-daily (DOM click works even while the
// attract screen is hidden) while a round is running — startRound()
// cancels the old loop first, exactly like the real "Play again" path.
// Latency = click -> 2 rAF ticks later (new loop ticking). 20 samples,
// report median + P95. Claim rule (D007/D027): P95 < 50ms -> claim
// "<50ms (P95 measured)"; otherwise keep "<1s". Never claim "16ms".
// Usage: node tests/reset-p95.mjs [--out tests/results/reset-p95.json]
'use strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME = process.env.CHROME_BIN ||
  path.join(process.env.HOME, 'workspace/chrome/install/opt/google/chrome/chrome');
const GAME_PORT = 4173;
const CDP_PORT = 9223;
const GAME_BASE = `http://127.0.0.1:${GAME_PORT}/`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function arg(name, def) {
  const i = process.argv.indexOf('--' + name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : def;
}
const outPath = arg('out', 'tests/results/reset-p95.json');
const N = parseInt(arg('n', '20'), 10);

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
async function chromeUp() {
  try { return (await fetch(`http://127.0.0.1:${CDP_PORT}/json/version`)).ok; } catch (e) { return false; }
}
async function serverUp() {
  try { return (await fetch(GAME_BASE, { method: 'HEAD' })).ok; } catch (e) { return false; }
}
function percentile(arr, p) {
  const a = arr.slice().sort((x, y) => x - y);
  return a[Math.min(a.length - 1, Math.floor(p * a.length))];
}
function median(arr) {
  const a = arr.slice().sort((x, y) => x - y);
  const m = a.length >> 1;
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}

async function main() {
  let serverProc = null;
  if (!(await serverUp())) {
    serverProc = spawn('python3', ['-m', 'http.server', String(GAME_PORT), '--bind', '127.0.0.1'],
      { cwd: path.join(process.env.HOME, 'workspace/cloud9'), stdio: 'ignore', detached: true });
    for (let i = 0; i < 20 && !(await serverUp()); i++) await sleep(500);
  }
  let chromeProc = null;
  if (!(await chromeUp())) {
    chromeProc = spawn(CHROME, [
      '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
      '--mute-audio', '--no-first-run', '--no-default-browser-check',
      '--disable-background-timer-throttling', '--disable-renderer-backgrounding',
      '--disable-backgrounding-occluded-windows',
      '--window-size=1280,800',
      `--user-data-dir=/tmp/skyflick-chrome-reset-${process.pid}`,
      `--remote-debugging-port=${CDP_PORT}`, 'about:blank',
    ], { stdio: 'ignore', detached: true, env: Object.assign({}, process.env, { HOME: '/tmp' }) });
    for (let i = 0; i < 30 && !(await chromeUp()); i++) await sleep(500);
  }
  const t = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = await connect(t.webSocketDebuggerUrl);
  await send(ws, 'Runtime.enable');
  await send(ws, 'Page.enable');
  await send(ws, 'Page.navigate', { url: GAME_BASE });
  await sleep(2500);
  await evalJs(ws, 'localStorage.clear(); "cleared"');
  // Start one round so the reset path has a live loop to cancel.
  await evalJs(ws, `document.getElementById('btn-daily').click()`);
  await sleep(2000);
  const vis = await evalJs(ws, 'document.visibilityState');
  const samples = [];
  for (let i = 0; i < N; i++) {
    const ms = await evalJs(ws, `
      new Promise(function (resolve) {
        var t0 = performance.now();
        document.getElementById('btn-daily').click();
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            resolve(Math.round((performance.now() - t0) * 10) / 10);
          });
        });
      })
    `);
    samples.push(ms);
    console.log(`reset ${i + 1}/${N}: ${ms} ms`);
    await sleep(300);
  }
  const result = {
    meta: { n: N, visibility: vis, method: 'click btn-daily mid-round -> 2 rAF ticks' },
    samples,
    medianMs: median(samples),
    p95Ms: percentile(samples, 0.95),
    maxMs: Math.max.apply(null, samples),
    verdict: percentile(samples, 0.95) < 50 ? 'P95 < 50ms -> claim "<50ms (P95 measured)"' : 'P95 >= 50ms -> keep "<1s"',
  };
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(result, null, 1));
  console.log(JSON.stringify(result, null, 1));
  try { ws.close(); } catch (e) {}
  if (chromeProc) { try { process.kill(-chromeProc.pid, 'SIGTERM'); } catch (e) {} }
  if (serverProc) { try { process.kill(-serverProc.pid, 'SIGTERM'); } catch (e) {} }
  process.exit(0);
}
main().catch((e) => { console.error('RESET ERROR: ' + (e && e.stack || e)); process.exit(2); });
