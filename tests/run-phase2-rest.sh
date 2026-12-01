#!/bin/bash
# Phase 2 remaining sweeps — run sequentially (one sweep at a time: each
# sweep owns CDP ports 9222-9224 + server 4173, so they must not overlap).
# Each sweep: 10 runs (Casual 450ms x 10 seeds) unless noted. ~4-5 min each.
cd ~/workspace/cloud9 || exit 1
run() { # $1=config $2=bot $3=outfile
  # Resume guard: skip when a valid result file already exists (10 runs,
  # 0 errors) — survives VM/service restarts mid-chain (30/11).
  if node -e "const d=require('./tests/results/$3'); process.exit(d.runs.length===10 && d.criteria.errors===0 ? 0 : 1)" 2>/dev/null; then
    echo "=== $(date +%H:%M:%S) SKIP $1/$2 — $3 already complete ==="
    return 0
  fi
  echo "=== $(date +%H:%M:%S) config=$1 bot=$2 ==="
  node tests/bot-sweep.mjs --config "$1" --bot "$2" --levels 450 \
    --out "tests/results/$3" --concurrency 3 2>&1 | tail -2
}
# C — chain variants on A (D023). Baselines first: chain-delay (300-500ms,
# spec §6.3 — documents the TTL-bound 0% finding, F-02) then
# chain-delay-fast (150-250ms, clustered-tap model — the one that
# discriminates variants). Variants run with chain-delay-fast.
# C-radius36 dropped: 34 (baseline) vs 38 brackets the radius decision.
run A chain-delay run-C-A-baseline.json
run A chain-delay-fast run-C-A-baseline-fast.json
run C-deadline35 chain-delay-fast run-C-deadline35.json
run C-deadline45 chain-delay-fast run-C-deadline45.json
run C-radius38 chain-delay-fast run-C-radius38.json
run C-freq45 chain-delay-fast run-C-freq45.json
run C-freq8 chain-delay-fast run-C-freq8.json
run C-gate chain-delay-fast run-C-gate.json
# D — decoy variants on A, careless bot (D025).
run D-pen0 careless5 run-D-pen0-c5.json
run D-pen0 careless10 run-D-pen0-c10.json
run D-pen200 careless5 run-D-pen200-c5.json
run D-pen200 careless10 run-D-pen200-c10.json
run D-cap1 careless5 run-D-cap1-c5.json
run D-cap1 careless10 run-D-cap1-c10.json
run D-cap2 careless5 run-D-cap2-c5.json
run D-cap2 careless10 run-D-cap2-c10.json
# Core start ratio (D024) — plain bot, Casual.
run A-core36 plain run-A-core36.json
run A-core41 plain run-A-core41.json
# Speed threshold (D022) — jitter bot, Casual.
run O jitter run-jitter-O.json
run A-speed450 jitter run-jitter-A-speed450.json
echo "=== ALL DONE $(date +%H:%M:%S) ==="
