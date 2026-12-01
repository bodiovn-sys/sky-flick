# AI Mistake → Human Fix (corrections.md, D012)

Mẫu 4-beat (theo `AI-CONSULTATION-GEMINI.md` Chat 3): AI đề xuất gì → sai
ở đâu → người sửa gì → verify thế nào. Chỉ ghi case thật, có số đo hoặc
test đi kèm. Không ghi case chưa kiểm chứng.

---

## C-01 — GPT: trần tổng HitScore 2.0× (30/11/2026)

- **AI đề xuất gì:** GPT Chat 1 (P001): trần toàn bộ HitScore 1.6–2.0×
  (điểm tối đa/viên 160–200) để chống điểm nổ.
- **Sai ở đâu:** Trần tổng giết tiến trình streak: với trần 2.0×, người
  chơi Perfect gần như không tách được khỏi Casual — phân tích tổng hợp
  §3.2 dự tính C3 ≈ 1,14× (band ≥1,5×).
- **Người sửa gì:** Không áp trần vào build. Đo config B (GPT-cap đầy đủ)
  bằng bot sweep 40 run trước khi quyết.
- **Verify thế nào:** `tests/results/run-B.json` — C3 = 1,25 **FAIL**,
  Fast/Medium = 1,06×. Quyết định D026: **loại vĩnh viễn trần tổng**.

## C-02 — Gemini: reset ~16ms (30/11/2026)

- **AI đề xuất gì:** Gemini Chat 1 (P004): Reset ~16ms, test assert <50ms.
- **Sai ở đâu:** 16ms là số Gemini suy luận, chưa từng đo — đo thật trong
  headless Chrome cho 30,8ms median.
- **Người sửa gì:** Không claim 16ms ở bất kỳ đâu. Claim thay bằng số đo:
  "<50ms (P95 đo được)".
- **Verify thế nào:** `tests/results/reset-p95.json` — 20 lần reset,
  median 30,8ms, P95 32,3ms, max 32,3ms. Quyết định D027.

## C-03 — GPT + Gemini: deadline chain là ràng buộc chính (30/11/2026)

- **AI đề xuất gì:** Cả hai bên đều tune chain bằng deadline (GPT 4.5s,
  Gemini 3.5s) và radius (38px / 36px), giả định deadline là ràng buộc
  hoàn thành chuỗi. Ngưỡng quyết định của synthesis §6.3: chain <30% →
  nới deadline +0,5s / +2px.
- **Sai ở đâu:** Ràng buộc thật là **TTL của target (550–950ms)**, không
  phải deadline 3,2s (tổng hợp §1 đã ghi nhận nhưng ngưỡng §6.3 không tính
  tới). Với nhịp bấm 300–500ms, cú bấm thứ 3 tới lúc ~1300ms sau spawn —
  target đã biến mất. Mọi biến thể deadline/radius đều không sửa được.
- **Người sửa gì:** Không áp ngưỡng §6.3 một cách máy móc. Đo thêm mode
  bot `chain-delay-fast` (150–250ms, nhịp bấm cụm thực tế) và chạy đủ biến
  thể C để chứng minh bằng số rằng các núm deadline/radius/tần suất/gate
  không đưa được tỉ lệ hoàn thành vào band 40–55%.
- **Verify thế nào:** `tests/results/run-C-A-baseline.json` — chain-delay
  300–500ms, 10 seed, chainRate = **0** (~230 chuỗi thử, 0 hoàn thành);
  `tests/results/smoke-chaindelay-fast.json` — mode fast 1 seed, chainRate
  0,043. Chi tiết trong `FAILURE_LOG.md` F-02. Quyết định D023: **không
  chốt bằng các biến thể này** — cần đổi TTL chain target (vòng AI tiếp
  theo, không tự đổi trong Phase 2).

## C-04 — GPT + Gemini: kỳ vọng phân bố điểm (30/11/2026)

- **AI đề xuất gì:** GPT (P001): điểm trung vị 1.300–1.600, giỏi
  2.900–3.400. Gemini (P004): lần đầu 3.000–4.500, expert 8.000–11.000,
  trần lý thuyết ~15.000–18.000.
- **Sai ở đâu:** Số đo thật cao hơn kỳ vọng cả hai bên ~40×: bot Casual
  (450ms) đã 84.882 (config O), bot Fast (100ms) 111.616 — điểm đang nổ
  đúng như cảnh báo trần hệ số nhân của GPT, nhưng thang điểm kỳ vọng của
  cả hai bên đều sai hẳn.
- **Người sửa gì:** Không đưa bất kỳ con số kỳ vọng nào của AI vào
  README/video. Mọi claim điểm chỉ lấy từ phân bố đo được (D019).
- **Verify thế nào:** `tests/results/run-O.json`, `run-A.json`,
  `run-B.json` (median theo 4 level, 10 seed mỗi level).

## C-05 — Synthesis: band C1 hiệu chuẩn sai giao thức (30/11/2026)

- **Vấn đề (không phải lỗi AI mà lỗi hiệu chuẩn của chính tổng hợp):**
  Band C1 (Fast/Slow trong 3–10×) được hiệu chuẩn trên spread Phase 1
  (150ms vs 800ms = 6,82×), nhưng giao thức đo D015 dùng 100/600ms nên
  tỉ số tự nhiên nhỏ hơn — cả config O (1,67×) và A (1,76×) đều FAIL C1
  dù điểm tuyệt đối đã giảm đúng như dự tính.
- **Sai ở đâu:** Đo thêm cho thấy C1 FAIL là cấu trúc (mọi bot giữ streak
  tối đa cả ván; khác biệt duy nhất là số hit + speed bonus), không phải
  do tiers streak — làm phẳng tiers nén Fast và Slow gần như cùng tỉ lệ.
- **Người sửa gì:** Ghi rõ C1 FAIL ở cả O và A kèm giải thích cấu trúc và
  caveat hiệu chuẩn trong `DECISION_LOG.md` D020; **không tự sửa band C1**,
  chuyển sang vòng AI tiếp theo cùng D029.
- **Verify thế nào:** `tests/results/run-O.json`, `run-A.json` + phân tích
  hitLog (bestCombo = số hit ở mọi level).

## C-06 — Synthesis: median "config A" đo bằng speed cũ 1,3/<350ms (1/12/2026)

- **Vấn đề (không phải lỗi AI mà lỗi đo của chính tổng hợp):** Median
  "config A" dùng trong cả vòng 2 (86.967 / 82.376 / 66.001 / 49.513,
  C1 1,76, Fast/Medium 1,32) được đo bằng speed cũ 1,3×/<350ms — diff
  đổi `SPEED_MULT_FAST` 1,3→1,15 chỉ áp vào `game.js` defaults SAU khi
  các sweep Phase 2 chạy, mà sweep chỉ override `streakTiers` qua `?cfg=`.
  Cả hai AI vòng 2 đều suy luận trên số stale này.
- **Sai ở đâu:** Số đo lại trên build hiện tại (40 run, 4 level × 10 seed)
  thấp hơn rõ rệt ở đầu nhanh: Fast 76.220 (không phải 86.967),
  C1 1,52 (không phải 1,76), Fast/Medium 1,16 (không phải 1,32) — và
  1,16× đã DƯỚI trigger D029 1,2×, tức D033 từ "chưa giải quyết" thành
  "xác nhận cần can thiệp" (ứng viên duy nhất: SpeedMult tuyến tính
  liên tục của Gemini). Kiểm n=2 trước đó (79.437 / 78.995 / 66.932 /
  53.276, C1 1,49, Fast/Medium 1,19) cùng hướng, nay bị n=10 thay thế.
- **Người sửa gì:** Đo lại toàn bộ baseline trên build hiện tại trước khi
  gửi vòng 3 (không dùng số stale nữa); cập nhật Common Context
  `docs/ROUND3-QUESTION-PACKS.md` bằng median mới + cảnh báo
  "medians re-measured 1/12/2026 on current build (speed 1.15/<450ms)".
- **Verify thế nào:** `tests/results/run-A2.json` — 40 run, 0 lỗi, cửa sổ
  visible; median 76.219,5 / 75.984 / 65.651 / 50.263; C1 1,52 FAIL (band
  cũ), C2 1,12 PASS, C3 2,20 PASS, Fast/Medium 1,16. Speed áp dụng đã
  kiểm chứng bằng số học: bot 100ms −12,4% và bot 300ms −7,8% so với
  run-A (khớp tỉ lệ 1,15/1,3 với tỉ lệ speed-bonus từng level); bot
  450/600ms gần như không đổi (−0,5%/+1,5%, nhiễu chạy). Chain trên build
  hiện tại (level 450, 10 seed): plain 1,000; chain-delay 300–500ms
  **0,000** (0/231 lần thử); chain-delay-fast 150–250ms **0,087**
  (19/231, khớp đúng số Phase 2); jitter 0,45 gộp (36/80) — artifact lập
  lịch (xem dưới). Chains offered 23,1/ván (22–24).
- **Phát hiện phụ — cờ "CFG-MISMATCH!" trong run-A2.json:** Mọi run đều
  bị gắn cờ này, nhưng đó là kỳ vọng cũ trong `tests/bot-sweep.mjs`
  (vẫn so `parsed.config` với defaults 350ms/1,3×), KHÔNG phải mismatch
  thật. Đừng sửa `game.js` vì cờ này; nếu dọn thì cập nhật kỳ vọng trong
  script sweep (chưa làm — để nguyên để kết quả so sánh được với run-A).
- **Phát hiện phụ — vì sao jitter chainRate ~0,40 là artifact:** Jitter
  gán mỗi node chain một delay độc lập ~N(450,100)ms, nên node 2/3 thường
  bấm TRƯỚC node 1 → `recordChainHit` phá chain ngay (bấm sai thứ tự) và
  chain đó không được tính là attempt (`chainAttempts` chỉ đếm khi node 1
  trúng đầu tiên). Jitter chỉ attempt 8,0 chuỗi/ván (so với 23,1 ở các
  mode khác) và hoàn thành 36/80 attempt — đo thứ tự bấm ngẫu nhiên, không
  phải kỹ năng chain của người. Khoảng human-paced trung thực vẫn là
  **[0% (chain-delay) – 8,7% (chain-delay-fast)]**. Quyết định D035.
