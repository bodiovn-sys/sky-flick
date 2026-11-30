// Bot playtest — measures REAL gameplay numbers at a given skill level.
// Usage: node /tmp/bot-playtest.mjs <delayMs> [outerFrac]
//  delayMs: bot reaction delay after spotting a target (150 fast / 400 mid / 800 slow)
//  outerFrac: fraction of clicks aimed at the outer ring instead of the core (default 0.3)
// The bot runs in-page (precise timing), avoids decoys, clicks chain targets in DOM order.
// Prints one JSON line with measured end-screen numbers + bot's own counts.
'use strict';
const PORT = 9222;
const GAME = 'http://127.0.0.1:4173/';
const delayMs = parseInt(process.argv[2] || '400', 10);
const outerFrac = parseFloat(process.argv[3] || '0.3');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let msgId = 0;
const pending = new Map();
async function newTarget() {
  const res = await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' });
  return res.json();
}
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
async function main() {
  const t = await newTarget();
  const ws = await connect(t.webSocketDebuggerUrl);
  await send(ws, 'Runtime.enable');
  await send(ws, 'Page.enable');
  await send(ws, 'Page.navigate', { url: GAME });
  await sleep(2500);
  await evalJs(ws, `localStorage.clear(); 'cleared'`);
  await evalJs(ws, `
    window.__botStats = { seen: 0, clicked: 0, decoysSeen: 0, chainSeen: 0 };
    window.__botDelay = ${delayMs};
    window.__botOuter = ${outerFrac};
    window.__botTimer = setInterval(function () {
      document.querySelectorAll('#field .target').forEach(function (el) {
        if (el.__botSeen) return; el.__botSeen = true;
        if (el.classList.contains('decoy')) { window.__botStats.decoysSeen++; return; }
        if (el.classList.contains('chain')) window.__botStats.chainSeen++;
        window.__botStats.seen++;
        setTimeout(function () {
          if (!el.isConnected) return;
          var r = el.getBoundingClientRect();
          var fr = document.getElementById('field').getBoundingClientRect();
          var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
          if (Math.random() < window.__botOuter) {
            var ang = Math.random() * Math.PI * 2;
            cx += Math.cos(ang) * r.width * 0.4; cy += Math.sin(ang) * r.height * 0.4;
          }
          el.dispatchEvent(new MouseEvent('click', { clientX: cx, clientY: cy, bubbles: true }));
          window.__botStats.clicked++;
        }, window.__botDelay);
      });
    }, 50);
    'bot-armed';
  `);
  await evalJs(ws, `document.getElementById('btn-daily').click()`);
  let ended = false;
  for (let i = 0; i < 45; i++) {
    await sleep(2000);
    ended = await evalJs(ws, `!document.getElementById('screen-end').classList.contains('hidden')`);
    if (ended) break;
  }
  const statsText = await evalJs(ws, `document.getElementById('end-stats').innerText`);
  const botStats = await evalJs(ws, `JSON.stringify(window.__botStats)`);
  const vis = await evalJs(ws, `document.visibilityState`);
  console.log(JSON.stringify({
    skillDelayMs: delayMs, outerFrac: outerFrac, ended: ended, visibility: vis,
    endScreen: statsText, bot: JSON.parse(botStats || '{}'),
  }, null, 1));
  process.exit(0);
}
main().catch((e) => { console.error('BOT ERROR: ' + (e && e.stack || e)); process.exit(2); });
