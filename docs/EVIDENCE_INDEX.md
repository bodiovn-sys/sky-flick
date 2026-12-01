# EVIDENCE INDEX — Sky Flick (Cloud9 x JetBrains)

Mọi claim trong repo / video / bài nộp phải trỏ tới một bằng chứng ở đây.
Không có bằng chứng = không claim (D019). "Đo được" nghĩa là có file
JSON/log + lệnh chạy lại được; "CHƯA KIỂM CHỨNG" nghĩa là mới là ý kiến AI
hoặc tính toán trên giấy.

## Claim → bằng chứng

| Claim | Bằng chứng | Trạng thái |
|---|---|---|
| Game chơi được full round 60s: attract → play → score | Bot playtest Phase 1 (3 cấp, cùng daily seed) + QA headless Chrome 11/11 (2 window visible) — xem `docs/PLAN.md` §7 | Đo được 30/11 |
| Bot Fast 111.592 / Medium 86.550 / Slow 16.363 (1 seed, Phase 1) | `docs/PLAN.md` §7 + `docs/AI-SYNTHESIS-ROUND1.md` §1 | Đo được 30/11 |
| Determinism: cùng seed → cùng spawn sequence | Test G6 (`tests/game.test.cjs`) + bot verify 3 lần + sweep determinism check (mỗi file `tests/results/run-*.json` có `determinismWarnings`) | Đo được, giữ sau mọi thay đổi (D016) |
| Reset <50ms (P95 đo được) | `tests/results/reset-p95.json` — 20 lần reset liên tiếp, median 30,8ms, P95 32,3ms, max 32,3ms, visibility=visible | Đo được 30/11 (D027 — xem `docs/DECISION_LOG.md`) |
| Streak tiers 20/2,5 ; 30/3,0 (config A) — C2/C3 PASS, **C1 FAIL** | `tests/results/run-A.json` (40 run: 4 level × 10 seed) — C1 = 1,76 FAIL (band 3–10×), C2 = 1,21 PASS, C3 = 2,21 PASS; C1 FAIL là cấu trúc (mọi bot giữ streak tối đa cả ván), xem `docs/DECISION_LOG.md` D020 | Đo được 30/11 (D020) |
| Trần tổng 2,0× của GPT FAIL C3 (Plan B không cần) | `tests/results/run-B.json` (40 run config B) — C3 = 1,25 FAIL, Fast/Medium = 1,06× | Đo được 30/11 (D026 — loại vĩnh viễn) |
| Chain deadline/radius/tần suất/gate (D023) | `tests/results/run-C-*.json` (bot chain-delay-fast 150–250ms, level Casual): baseline 0,087; deadline35 0,043; deadline45 0,043; radius38 0,044; freq45 0,081; freq8 0,091; gate 0,063 + baseline chain-delay 300–500ms `run-C-A-baseline.json` (chainRate = 0 trên 10 seed) — **không biến thể nào vào band 40–55%; chain bị TTL ràng buộc, xem F-02** | Đo được 30/11 (D023 — không chốt) |
| Bot chain-delay tính khoảng cách sai thời điểm (F-02) | `docs/FAILURE_LOG.md` F-02 + `tests/results/smoke-chaindelay.json` (23 chuỗi thử / 0 hoàn thành sau khi sửa bot) | Đo được 30/11 |
| AI Workflow: prompts vòng 1 (P001–P006) | `docs/prompts/` — ý định đã hỏi + link chat (nguyên văn chỉ trong lịch sử chat); từ Phase 2 ghi nguyên văn khi gửi | Ghi chép 30/11 (D012) |
| AI Workflow: diff Phase 2 + corrections | `docs/diffs/phase2-tuning-instrumentation.diff` + `phase2-tests-G7-G11.diff`; `docs/ai-log/corrections.md` (C-01–C-05, case thật có số đo) | Ghi chép 30/11 (D012) |
| Decoy penalty model + cap (D025) | `tests/results/run-D-*.json` (bot careless 5%/10%, level Casual; loss median theo seed vs bot sạch A): pen0 2,5%/5,9%; pen200 1,6%/0,5% (loại — quá yếu); cap1 −0,1%/3,6%; cap2 1,7%/5,7% → **giữ −50+bẻ streak, cap 2** | Đo được 30/11 (D025) |
| ZoneMult 1,5 vs 1,35 (D021) | Tỉ lệ core-hit ở bot Casual trong `run-O.json` (0,706) / `run-A.json` (0,726) / `run-A-core36.json` (0,700) / `run-A-core41.json` (0,717) — mọi config 0,67–0,73, trên band 30–60%; ngưỡng sai chỉ tiêu (ZoneMult đổi tiền thưởng, không đổi vị trí bấm) → **giữ 1,5** | Đo được 30/11 (D021) |
| SpeedMult + ngưỡng 350 vs 450ms (D022) | Bot jitter `tests/results/run-jitter-O.json` (9,1% hit <350ms → chuyển 450ms) + `run-jitter-A-speed450.json` (35,3% hit <450ms) + kiểm chứng build đã áp `verify-adopted-jitter.json` (44,4%) → **chốt 1,15/<450ms** | Đo được 30/11 (D022) |
| Precision Core tỉ lệ đầu (D024) | `tests/results/run-A-core36.json` (core 0,700) / `run-A-core41.json` (0,717) vs baseline A (0,726) — núm quá yếu, **giữ 50%→30%** | Đo được 30/11 (D024) |
| Build đã áp config (D020+D022+D025) | `tests/results/verify-adopted.json` (plain 2 seed: 79.437/78.995/66.932/53.276; C2 1,10 PASS, C3 2,17 PASS, C1 1,49 FAIL) + `verify-adopted-jitter.json` (median 57.523, 44,4% speed bonus) | Đo được 30/11 |
| Analyzer tính careless loss sai baseline (F-03) | `docs/FAILURE_LOG.md` F-03 — baseline bị run-O ghi đè (loss 22–27% sai); đã sửa chỉ lấy config A (loss đúng 0,5–5,9% ở c10) | Đo được 30/11 |
| Test 30 người thật (D028) | — | CHƯA ĐO (cần người thật, không làm bằng bot) |
| Nén Fast/Medium (D029) | Tỉ số median 100ms/450ms trong `run-O.json` / `run-A.json` | Chỉ quan sát, không chốt (cần vòng hỏi AI tiếp theo) |
| Leaderboard 2 màn hình đồng bộ live | QA 11/11 Phase 1 (2 window visible, board 1 → 2 entry) | Đo được 30/11 |
| Tab ẩn bị throttle — 1 Chrome/worker (F-01) | `docs/FAILURE_LOG.md` F-01 + `tests/results/smoke-O2.json` | Đo được 30/11 |

## File đo Phase 2 (giao thức D015: 4 level × 10 seed = 40 run/config)

| File | Config | Bot | Dùng cho |
|---|---|---|---|
| `tests/results/run-O.json` | O (baseline) | plain | D020/D021/D024/D029 (mốc so sánh) |
| `tests/results/run-A.json` | A (Gemini-flatten) | plain | D020 (chốt tiers 20/30) |
| `tests/results/run-B.json` | B (GPT-cap) | plain | D026 (xác nhận FAIL C3, loại Plan B) |
| `tests/results/run-C-A-baseline.json` | A | chain-delay (300–500ms), Casual | D023 (baseline — chainRate 0, TTL-bound, F-02) |
| `tests/results/run-C-A-baseline-fast.json` | A | chain-delay-fast (150–250ms), Casual | D023 (baseline mode fast) |
| `tests/results/run-C-deadline35.json` | C-deadline35 | chain-delay-fast, Casual | D023 |
| `tests/results/run-C-deadline45.json` | C-deadline45 | chain-delay-fast, Casual | D023 |
| `tests/results/run-C-radius38.json` | C-radius38 | chain-delay-fast, Casual | D023 |
| `tests/results/run-C-freq45.json` | C-freq45 | chain-delay-fast, Casual | D023 |
| `tests/results/run-C-freq8.json` | C-freq8 | chain-delay-fast, Casual | D023 |
| `tests/results/run-C-gate.json` | C-gate | chain-delay-fast, Casual | D023 |
| `tests/results/run-D-pen0.json` | D-pen0 | careless5 + careless10, Casual | D025 |
| `tests/results/run-D-pen200.json` | D-pen200 | careless5 + careless10, Casual | D025 |
| `tests/results/run-D-cap1.json` | D-cap1 | careless5 + careless10, Casual | D025 |
| `tests/results/run-D-cap2.json` | D-cap2 | careless5 + careless10, Casual | D025 |
| `tests/results/run-A-core36.json` | A-core36 | plain, Casual | D024 |
| `tests/results/run-A-core41.json` | A-core41 | plain, Casual | D024 |
| `tests/results/run-jitter-O.json` | O | jitter, Casual | D022 (ngưỡng 350ms: 9,1%) |
| `tests/results/run-jitter-A-speed450.json` | A-speed450 | jitter, Casual | D022 (ngưỡng 450ms: 35,3%) |
| `tests/results/verify-adopted.json` | O (= adopted defaults) | plain, 4 levels × 2 seeds | Kiểm chứng build đã áp |
| `tests/results/verify-adopted-jitter.json` | O (= adopted defaults) | jitter, Casual × 2 seeds | Kiểm chứng build đã áp (D022) |
| `tests/results/reset-p95.json` | O | — | D027 |

## Cách chạy lại một phép đo

```bash
cd ~/workspace/cloud9
node tests/bot-sweep.mjs --config A --out tests/results/run-A.json
node tests/bot-sweep.mjs --config C-deadline45 --bot chain-delay-fast --levels 450 --out tests/results/run-C-deadline45.json
node tests/reset-p95.mjs
```

Mọi file kết quả ghi `meta` (config, bot, levels, seeds, concurrency,
window 1280×800) + `criteria` (C1/C2/C3 + verdict) + `runs` (từng run:
score, hits, coreHitRate, speedBonusFrac, chainRate, c3, visibility).
Run nào `visibility != visible` hoặc `cfgMismatch` đều bị loại khỏi
criteria (xem `docs/FAILURE_LOG.md` F-01).
