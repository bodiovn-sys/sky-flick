# DECISION LOG — Sky Flick (Cloud9 x JetBrains)

Nhật ký quyết định tuning + trình bày cho game Sky Flick. Mỗi quyết định ghi:
giá trị từng AI đề xuất, giá trị trong build hiện tại, giá trị chốt (hoặc đang
chờ đo + ngưỡng quyết định), ngày, nguồn.

Quy tắc (theo `BAI-HOC.md`): chỉ điểm HỘI TỤ của cả GPT lẫn Gemini mới là lõi
đáng tin; số nào chưa đo ghi rõ **CHƯA KIỂM CHỨNG**. File tổng hợp hội tụ:
`docs/AI-SYNTHESIS-ROUND1.md`.

Trạng thái: **CHỐT** = đã quyết, đưa vào build/docs Phase 2. **CHỜ ĐO** = chưa
quyết, chờ kết quả bot playtest / test người theo ngưỡng ghi trong quyết định.

---

## D001 — Streak tiers 5 / 10 — CHỐT (30/11/2026)

- **GPT đề xuất:** 4/1,15 ; 8/1,25 (Chat 1).
- **Gemini đề xuất:** giữ 5/1,5 ; 10/2,0 (Chat 1).
- **Build hiện tại:** 5/1,5 ; 10/2,0 (`game.js` STREAK_TIERS, test G1).
- **Quyết định:** **Giữ 5/1,5 ; 10/2,0.** Ba nguồn đồng ý (build + Gemini giữ
  nguyên; GPT chỉ dịch mốc sớm hơn 1 hit với hệ số thấp hơn — không đủ căn cứ
  đổi khi 2/3 nguồn giữ nguyên).
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1; `AI-CONSULTATION-GEMINI.md`
  Chat 1; `game.js` STREAK_TIERS.

## D002 — Làm phẳng đỉnh streak + trần hệ số nhân — CHỐT HƯỚNG (30/11/2026)

- **GPT đề xuất:** trần TỔNG 1,6–2,0× (tối đa 160–200/hit); tiers
  14/1,40 ; 20/1,60, bỏ mốc 30 (Chat 1).
- **Gemini đề xuất:** trần STREAK 3,0× — 20/2,5 ; 30/3,0 (Chat 1).
- **Build hiện tại:** không trần; 20/3,0 ; 30/4,0; tối đa 7,8× (11,7× với
  chain bonus).
- **Quyết định:** **CHỐT hướng làm phẳng đỉnh; giá trị làm việc cho vòng đo
  A/B: 20/2,5 ; 30/3,0 (Gemini). KHÔNG áp trần tổng 1,6–2,0× của GPT.**
  Lý do: trần tổng 2,0× bị chạm từ streak 14 (1,35×1,15×1,40 = 2,17× > 2,0),
  làm tiers 14/20 của chính GPT thành code chết và HUD nói dối người chơi;
  tỉ lệ hệ số hit 31–140 / hit 1–10 chỉ ≈1,14× (dưới ngưỡng C3 = 1,5×) —
  streak mất ý nghĩa sau ~10 hit. Quan ngại "điểm nổ" của GPT được giữ lại
  dưới dạng tiêu chí chấp nhận C2 (top-10% ≤ 2,5× median); nếu config
  Gemini-flatten FAIL C2 thì trần tổng 2,0× quay lại làm Plan B (D026).
  Xem phân tích đầy đủ: `AI-SYNTHESIS-ROUND1.md` §3.
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1; `AI-CONSULTATION-GEMINI.md`
  Chat 1; `AI-SYNTHESIS-ROUND1.md` §3.

## D003 — Chain bonus 1,5× — CHỐT (30/11/2026)

- **GPT đề xuất:** 1,25× (Chat 1).
- **Gemini đề xuất:** giữ 1,5× (Chat 1).
- **Build hiện tại:** 1,5× (`game.js` CHAIN_BONUS_MULT, test G3 assert
  bonus 195 = 50% của 390).
- **Quyết định:** **Giữ 1,5×.** Build + Gemini đồng ý; GPT đơn nguồn. Đo được
  Phase 1: chain bonus = 19,9% (Fast) / 20,3% (Medium) tổng điểm — dưới
  ngưỡng xem lại 25%. **Xem lại nếu vòng đo §6 cho chain bonus >25% tổng
  điểm** (lúc đó thử 1,25×).
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1; `AI-CONSULTATION-GEMINI.md`
  Chat 1; số đo bot Phase 1 (`PLAN.md` §7).

## D004 — Precision Core: tỉ lệ cuối 30% — CHỐT (30/11/2026)

- **GPT đề xuất:** 36% từ giây 0, thu về 30% ở 20–50s (Chat 1).
- **Gemini đề xuất:** bullseye 18px / target 44px (~41%), −2px ở 20+ hit,
  tối thiểu 14px (Chat 1).
- **Build hiện tại:** tỉ lệ core 50% → 30% tuyến tính cả ván
  (`game.js` CORE_RATIO_START 0,5 / END 0,30, test G2).
- **Quyết định:** **Giữ tỉ lệ cuối 30%.** GPT + build đồng ý mốc cuối. Tỉ lệ
  đầu giảm từ 50% về 36–41% (hướng hội tụ — cả hai AI đều nói 50% quá rộng);
  giá trị chính xác chờ đo (D024).
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1; `AI-CONSULTATION-GEMINI.md`
  Chat 1; `game.js` CORE_RATIO_START/END.

## D005 — Phases 0–15 / 15–45 / 45–60 + ramp spawn — CHỐT (30/11/2026)

- **GPT đề xuất:** 0–8 / 8–50 / 50–60 (Overdrive chỉ 10s cuối, tăng tốc 15%)
  (Chat 1).
- **Gemini đề xuất:** giữ Overdrive 45–60s; spawn Overdrive 0,85s→0,7s,
  decoy 40% (Chat 1).
- **Build hiện tại:** 0–15 / 15–45 / 45–60; spawn 750→380ms tuyến tính;
  TTL 950→550ms (test G5).
- **Quyết định:** **Giữ 0–15 / 15–45 / 45–60 và giữ ramp tuyến tính.**
  Build + Gemini đồng ý mốc Overdrive 45s. Ramp hiện tại đã nhanh hơn đề
  xuất của cả hai AI (cuối ván ~380ms so với 700ms của Gemini) — không cần
  tăng tốc thêm. GPT đổi mốc phase là đơn nguồn.
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1; `AI-CONSULTATION-GEMINI.md`
  Chat 1; `game.js` ESCALATION_START_MS / OVERDRIVE_START_MS.

## D006 — Attract Mode 20s idle — CHỐT (30/11/2026)

- **GPT đề xuất:** 10s idle (Chat 1).
- **Gemini đề xuất:** giữ 20s idle (Chat 1).
- **Build hiện tại:** 20s (`game.js` ATTRACT_IDLE_MS).
- **Quyết định:** **Giữ 20s.** Build + Gemini đồng ý; GPT đơn nguồn. Xem lại
  khi test booth nếu màn attract hiếm khi kích hoạt (đo số lần kích hoạt/giờ).
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1; `AI-CONSULTATION-GEMINI.md`
  Chat 1; `game.js` ATTRACT_IDLE_MS.

## D007 — Claim Reset "<1s", số cụ thể phải là P95 đo được — CHỐT (30/11/2026)

- **GPT đề xuất:** giữ "<1s", KHÔNG nói "reset 16ms" nếu chưa đo, thay bằng
  P95 đo được (Chat 1).
- **Gemini đề xuất:** Reset ~16ms, test assert <50ms (Chat 1 + Chat 2).
- **Build hiện tại:** reset = cancel rAF + restart (~1 frame, ngân sách <1s).
- **Quyết định:** **Claim công khai "<1s". Mọi con số cụ thể (16ms/50ms)
  phải là P95 đo được (D027).** Cả hai AI đồng ý về nguyên tắc "claim phải
  đo được"; con số 16ms của Gemini là CHƯA KIỂM CHỨNG.
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1; `AI-CONSULTATION-GEMINI.md`
  Chat 1 + Chat 2.

## D008 — Decoy bắt đầu giây 15 — CHỐT (30/11/2026)

- **GPT đề xuất:** giây 30 (Chat 1).
- **Gemini đề xuất:** giữ giây 15 (Chat 1).
- **Build hiện tại:** giây 15 (`game.js` ESCALATION_START_MS, test G4 assert
  decoyChance = 0 trước 15s, 0,15 từ 15s).
- **Quyết định:** **Giữ giây 15.** Build + Gemini đồng ý; GPT đơn nguồn.
  Lý do GPT (đừng phạt người mới quá sớm) được xử lý bằng gate chain (D023)
  và tỉ lệ decoy thấp ở escalation (0,15) — xem lại nếu test người cho
  >20% người mới bấm decoy trong 30s đầu (D028).
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1; `AI-CONSULTATION-GEMINI.md`
  Chat 1; `game.js` decoyChance.

## D009 — Điểm khác biệt dẫn đầu: daily seed + scouting report — CHỐT (30/11/2026)

- **GPT đề xuất:** daily seed + scouting report (flick distance) là khác biệt
  chính, không phải "1 mode"; slogan README nháp: "Sky Flick is a 60-second
  aim trainer for physical booths. One mode, no tutorial, and a daily
  deterministic challenge with a personal scouting report." (Chat 2).
- **Gemini đề xuất:** Daily Seed là spine thống nhất; pitch: "Sky Flick is
  Wordle meets Aim Lab for live esports booths: one 60-second deterministic
  course, understood in 2 seconds, mastered over days." (Chat 2).
- **Build hiện tại:** daily seed (UTC dateSeed) + streak + scouting report
  (flick distance, avg/best reaction, best combo) đã có trong Phase 1.
- **Quyết định:** **Dẫn đầu bằng daily seed + scouting report trong mọi
  tài liệu/video/description.** Dùng câu pitch của Gemini làm câu judge phải
  nhớ; slogan GPT làm bản nháp README. Không dẫn đầu bằng "1 mode" (GPT
  cảnh báo dễ bị xem là thiếu tính năng).
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 2; `AI-CONSULTATION-GEMINI.md`
  Chat 2.

## D010 — Thứ tự ưu tiên tiêu chí: Tech > Design > Idea > Presentation > Impact — CHỐT (30/11/2026)

- **GPT đề xuất:** Tech > Design > Idea > Presentation > Impact (Chat 2).
- **Gemini đề xuất:** không xếp hạng; roleplay chấm Tech 9 / Design 7 /
  Impact 8 / Idea 8 / Presentation 7 (Chat 1 + Chat 2) — nhất quán với
  Tech trước.
- **Build hiện tại:** chưa xếp hạng.
- **Quyết định:** **Tech > Design > Idea > Presentation > Impact.** Dùng làm
  thứ tự phân bổ thời gian Phase 2–5. Lưu ý: 5 tiêu chí chấm nặng bằng nhau
  theo Rules §6 — thứ tự này là thứ tự ƯU TIÊN LÀM, không phải trọng số chấm.
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 2; `AI-CONSULTATION-GEMINI.md`
  Chat 1 + Chat 2; `PLAN.md` §1 (Rules §6).

## D011 — Thứ tự cắt khi thiếu thời gian: Chain → Decoy — CHỐT (30/11/2026)

- **GPT đề xuất:** cắt Slipstream Chain trước, rồi Storm Decoy; giữ scoring
  đã kiểm chứng + Precision Core + daily seed + streak + scouting report +
  leaderboard local + Reset <1s (Chat 2).
- **Gemini đề xuất:** không nêu thứ tự cắt; xếp hạng rủi ro: Chain 70%,
  Streak cliff 65%, Decoy 60%, Overdrive 55%, Precision Core 50% (Chat 1).
- **Build hiện tại:** chưa có thứ tự cắt.
- **Quyết định:** **Plan B khi thiếu thời gian: cắt Chain trước, rồi Decoy;
  giữ lại scoring + Precision Core + daily seed + streak + scouting +
  leaderboard + Reset <1s.** GPT đơn nguồn nhưng nhất quán với xếp hạng rủi
  ro của cả hai bên (Chain là rủi ro #1 cả hai).
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 2; `AI-CONSULTATION-GEMINI.md`
  Chat 1.

## D012 — AI Workflow Story: chuỗi chứng cứ + bộ docs — CHỐT (30/11/2026)

- **GPT đề xuất:** nguyên tắc Human problem → AI interaction → Code change
  → Verification → Human judgment; chuỗi truy vết P001→response→diff→test→
  commit; checklist E01–E14; AI_SHOWCASE 800–1.100 từ / 9 mục; METHODOLOGY
  250–400 từ; tooling explanation 100–180 từ; 12 rủi ro mất uy tín (Chat 3).
- **Gemini đề xuất:** thu thập TRONG lúc build: ai-log hàng ngày, corrections.md
  ≥3–5 case thật, screenshots WebStorm + Junie CLI/Air 5–8 cái, clip 10–15s
  ×3–4, verification receipts; 5 cách mất bonus $1.000 (Chat 3).
- **Build hiện tại:** AI_SHOWCASE.md + METHODOLOGY.md đã có (Phase 1); thiếu
  DECISION_LOG / TOOLCHAIN / FAILURE_LOG / EVIDENCE_INDEX / prompts/ / diffs/.
- **Quyết định:** **CHỐT cấu trúc chuỗi chứng cứ 5 bước + bộ docs.**
  DECISION_LOG.md lập trong task này. Còn lại (TOOLCHAIN, FAILURE_LOG,
  EVIDENCE_INDEX, prompts/, diffs/, ai-log hàng ngày, corrections.md) làm
  trong Phase 2. Không kể story hồi tố sau khi build xong; không khoe
  "magic wand" (AI đúng ngay lần đầu); không dùng transcript/chat chưa từng
  gửi làm bằng chứng.
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 3; `AI-CONSULTATION-GEMINI.md`
  Chat 3.

## D013 — Video demo: build thật, 1 ván 60s không cắt, <3 phút — CHỐT (30/11/2026)

- **GPT đề xuất:** 2:55, 16:9, voiceover + caption tiếng Anh; 0:08–1:08 một
  ván 60s liên tục không tua nhanh, không cắt countdown; hiện seed ngày +
  streak trong HUD; scouting report số thật; leaderboard 2 cửa sổ (có thể
  ngắt Wi-Fi sau khi tải xong); Reset <1s đo bằng frame; đoạn AI workflow
  2:02–2:37 (Chat 3).
- **Gemini đề xuất:** 2:35, 8 shot; 0:15–0:40 gameplay + Chain + Decoy +
  Overdrive; 0:40–1:00 daily seed (2 run cùng UTC date, 5 target đầu giống
  nhau); 1:20–1:45 booth proof (DevTools Network Offline, leaderboard live,
  Reset <1s); 1:45–2:20 AI Workflow; 2:20–2:35 end card (Chat 3).
- **Build hiện tại:** chưa quay video.
- **Quyết định:** **Video <3 phút (mục tiêu 2:35–2:55), build thật, 1 ván
  60s liên tục không cắt, hiện seed/streak/flick/leaderboard/reset; đoạn AI
  workflow ~35s; kết bằng repo public + README + license + methodology +
  AI Showcase + demo link.** Cả hai AI đồng ý mọi điểm cốt lõi; chỉ khác
  độ dài 2:35 vs 2:55 (nằm trong cùng band).
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 3; `AI-CONSULTATION-GEMINI.md`
  Chat 3.

## D014 — Test 30 người thật không hướng dẫn — CHỐT PHƯƠNG PHÁP (30/11/2026)

- **GPT đề xuất:** 30 người lạ: 24/30 hiểu trong 2s, ≥50% xong 1 chain,
  ≤20% người mới chạm decoy (Chat 1); thêm: ≥60% xong 1 chain, ≤30% chạm
  decoy, ≥90% biết game kết thúc trong 3s (Chat 2).
- **Gemini đề xuất:** video 10 người chơi thật liên tiếp (bằng chứng đổi ý
  giám khảo) (Chat 1); quy tắc "2-Second Readability" (Chat 2).
- **Build hiện tại:** chưa có test người.
- **Quyết định:** **CHỐT phương pháp: 30 người lạ, không hướng dẫn, chơi 1
  ván daily seed.** Ngưỡng hợp nhất xem D028 (chờ đo — ngưỡng chỉ chốt sau
  khi có số đo).
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1 + Chat 2;
  `AI-CONSULTATION-GEMINI.md` Chat 1 + Chat 2.

## D015 — Giao thức bot hợp nhất: 4 cấp × 10 seed — CHỐT (30/11/2026)

- **GPT đề xuất:** 600 ván/cấu hình (200 novice / 200 intermediate /
  200 skilled), 4 seed (3 ngày liên tiếp + 1 dự trữ) (Chat 1).
- **Gemini đề xuất:** 4 bot (Novice 600ms, Casual 450ms, Skilled 300ms,
  Perfect 100ms) × 10 seed × 60s = 40 run, ~40 phút, log JSON, ngưỡng
  quyết định (Chat 1).
- **Build hiện tại:** bot-playtest 3 cấp (150/400/800ms) × 1 seed
  (`tests/bot-playtest.mjs`).
- **Quyết định:** **Gate chuẩn: 4 cấp (100/300/450/600ms) × 10 seed
  (7 ngày liên tiếp + 3 dự trữ) = 40 run/config, log JSON, ngưỡng C1–C4.**
  Đề xuất 600 ván của GPT = 10 giờ/config real-time nên KHÔNG làm gate —
  chỉ làm sweep qua đêm/song song ở Phase 3 nếu còn thời gian. Chạy trong
  headless Chrome, window VISIBLE (tab ẩn bị Chrome throttle timer —
  bài học BAI-HOC.md §12).
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1; `AI-CONSULTATION-GEMINI.md`
  Chat 1; `AI-SYNTHESIS-ROUND1.md` §6.

## D016 — Determinism phải được TEST — CHỐT (30/11/2026)

- **GPT đề xuất:** cùng 1 seed, 3 build/3 ngày khác nhau phải giống hệt nhau
  (Chat 2).
- **Gemini đề xuất:** test mulberry32(utcDateSeed) giống nhau ở 2 browser
  context; Playwright test sync 2 tab trong 50ms, offline, zero network
  request (Chat 2).
- **Build hiện tại:** test G6 (cùng seed → cùng spawn sequence) + bot verify
  (sequence giống hệt 3 lần) — ĐÃ CÓ.
- **Quyết định:** **Determinism là yêu cầu TEST, không phải claim.**
  Đã đạt ở Phase 1 (G6 + bot). Phase 2 giữ test này chạy sau mọi thay đổi
  tuning (đổi hằng số không được phá determinism).
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 2; `AI-CONSULTATION-GEMINI.md`
  Chat 2; `tests/game.test.cjs` G6.

## D017 — Chỉ claim phạm vi local — CHỐT (30/11/2026)

- **GPT đề xuất:** "top 10 tại bàn" (cùng máy), "ngày đổi 07:00 giờ VN"
  (UTC 00:00), "chuỗi là chuỗi của máy/kiosk, không phải từng người"
  (Chat 2).
- **Gemini đề xuất:** Booth Operator Mode, throughput ~50 người/giờ/trạm,
  zero Wi-Fi, zero nhân viên (Chat 2).
- **Build hiện tại:** leaderboard localStorage cùng máy; streak theo máy.
- **Quyết định:** **Mọi tài liệu/video/description chỉ claim phạm vi local:**
  leaderboard + streak là của máy/kiosk, không phải của từng người; ngày
  đổi lúc 07:00 giờ VN. Không claim "lặp lại mỗi ngày" nếu không phân biệt
  được người chơi; không claim đồng bộ nhiều máy.
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 2; `AI-CONSULTATION-GEMINI.md`
  Chat 2.

## D018 — Không chuyển Rider; WebStorm + Junie CLI/Air — CHỐT (30/11/2026)

- **GPT đề xuất:** không cần chuyển sang Rider chỉ vì Category 3 gợi ý
  Rider; đóng băng toolchain 48–72h trước hạn nộp 02:00 13/1/2027 (Chat 3).
- **Gemini đề xuất:** vì sao WebStorm (không Rider — Rider cho C#/.NET/Unity,
  nặng/bundle bloat); vì sao Junie CLI/Air, KHÔNG plugin IDE (retiring,
  chết 3/12/2026) (Chat 3).
- **Build hiện tại:** WebStorm + Junie CLI/Air; `.idea/` + `.junie/` đã có.
- **Quyết định:** **Giữ WebStorm + Junie CLI/Air; không Rider, không Junie
  IDE plugin. Đóng băng toolchain 48–72h trước hạn nộp.** Giải thích lựa
  chọn trong Tooling Explanation (làm ở Phase 2).
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 3; `AI-CONSULTATION-GEMINI.md`
  Chat 3; `PLAN.md` §2.

## D019 — Claim điểm số chỉ dùng phân phối ĐO ĐƯỢC — CHỐT (30/11/2026)

- **GPT đề xuất:** không đưa số chưa đo; ngưỡng quyết định bằng bot (Chat 1).
- **Gemini đề xuất:** không trình bày giả thuyết Gemini như kết quả đo
  (Chat 1).
- **Build hiện tại:** chưa có claim điểm số trong repo/video.
- **Quyết định:** **Mọi con số điểm trong repo/video/bài nộp phải lấy từ
  phân phối đo được (§6), không dùng số AI đoán.** Căn cứ: cả hai AI đều
  đoán sai số đo thật — GPT thấp hơn 33–66×, Gemini thấp hơn 7,5× ở trần
  (xem `AI-SYNTHESIS-ROUND1.md` §1). Band lần đầu 3.000–4.500 của Gemini
  là ngoại lệ duy nhất còn đúng hướng cho NGƯỜI thật, vẫn phải xác nhận
  bằng test người (D028, tiêu chí C4).
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1; `AI-CONSULTATION-GEMINI.md`
  Chat 1; `AI-SYNTHESIS-ROUND1.md` §1.

---

## CHỜ ĐO (D020–D029)

### Tiêu chí chấp nhận (dùng chung)

- **C1:** Fast median / Slow median trong [3×, 10×] (đo hiện tại 6,82× — PASS).
- **C2:** top-10% score / median ≤ 2,5× (luật Gemini).
- **C3:** hệ số trung bình hit 31–140 / hit 1–10 ≥ 1,5×.
- **C4:** người chơi mới (22–26 hit) đạt 2.000–5.000 điểm (đo bằng test người).

## D020 — Streak tiers 20 / 30 — CHỜ ĐO (30/11/2026)

- **GPT đề xuất:** 14/1,40 ; 20/1,60, bỏ mốc 30 (Chat 1).
- **Gemini đề xuất:** 20/2,5 ; 30/3,0 (Chat 1).
- **Build hiện tại:** 20/3,0 ; 30/4,0.
- **Đang chờ đo:** ứng viên 20/1,6 vs 20/2,0 vs 20/2,5; 30-tier: bỏ vs 2,0
  vs 3,0. Config ứng viên: A (Gemini-flatten) vs B (GPT-cap) — xem
  `AI-SYNTHESIS-ROUND1.md` §6.2.
- **Ngưỡng quyết định:** config nào PASS cả C1 + C2 + C3 thì chốt; nếu nhiều
  config pass, chọn config có C2 thấp nhất (đầu trên gọn nhất).
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1; `AI-CONSULTATION-GEMINI.md`
  Chat 1.

## D021 — ZoneMult core 1,5 vs 1,35 — CHỜ ĐO (30/11/2026)

- **GPT đề xuất:** 1,35 (Chat 1).
- **Gemini đề xuất:** giữ 1,5 (Chat 1).
- **Build hiện tại:** 1,5 (`game.js` ZONE_MULT_CORE, test G1).
- **Đang chờ đo:** 1,5 vs 1,35.
- **Ngưỡng quyết định:** tỉ lệ core-hit ở bot Casual (450ms) trong band
  30–60% thì giữ 1,5; dưới 30% → core quá khó — xem lại kích thước core
  (D024) thay vì đổi ZoneMult.
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1; `AI-CONSULTATION-GEMINI.md`
  Chat 1.

## D022 — SpeedMult + ngưỡng 350ms vs 450ms — CHỜ ĐO (30/11/2026)

- **GPT đề xuất:** 1,15 nếu <450ms (Chat 1).
- **Gemini đề xuất:** giữ 1,3 nếu <350ms; riêng Overdrive <400ms (Chat 1).
- **Build hiện tại:** 1,3 nếu <350ms (`game.js` SPEED_FAST_MS 350,
  SPEED_MULT_FAST 1,3, test G1 assert 349→1,3 ; 350→1,0).
- **Đang chờ đo:** 1,3/<350ms vs 1,15/<450ms (cần bot reaction-jitter —
  `AI-SYNTHESIS-ROUND1.md` §6.3).
- **Ngưỡng quyết định:** tỉ lệ hit được speed bonus ở bot Casual: <20% ở
  ngưỡng 350ms → ngưỡng quá gắt với người thật, chuyển 450ms; >60% → ngưỡng
  quá dễ, giữ 350ms.
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1; `AI-CONSULTATION-GEMINI.md`
  Chat 1.

## D023 — Chain: deadline / radius / tần suất / gate — CHỜ ĐO (30/11/2026)

- **GPT đề xuất:** deadline 4,5s; radius 38px; bonus 1,25×; mỗi 8 target,
  tối đa 3 chuỗi/ván; hướng dẫn số 1→2→3 ở lần đầu (Chat 1).
- **Gemini đề xuất:** deadline 3,5s; radius 36px; bonus giữ 1,5×; mỗi 4–5
  target; khoảng cách node tối đa 100px; kích hoạt từ hit thứ 5, tắt sau
  45s (Chat 1).
- **Build hiện tại:** deadline 3,2s; radius 34px; bonus 1,5×; mỗi 3–4 spawn;
  không gate (test G3).
- **Đang chờ đo:** deadline 3,5s vs 4,5s; radius 36 vs 38px; tần suất 4–5 vs
  8; gate từ hit #5 + tắt sau 45s vs không gate. (Bonus chain đã chốt giữ
  1,5× ở D003, không đo lại.)
- **Ngưỡng quyết định:** bot chain-tap-delay (300–500ms giữa các cú bấm
  chain): tỉ lệ hoàn thành chain của bot Casual trong **40–55%** thì chốt;
  <30% → nới deadline +0,5s / +2px (luật Gemini); >70% → siết −0,5s / −2px.
  Lưu ý: đề xuất "mỗi 8 target, tối đa 3 chuỗi/ván" của GPT mâu thuẫn nội bộ
  (140 spawn / 8 ≈ 17 chain, không phải 3) — đo tần suất, không đo con số 3.
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1; `AI-CONSULTATION-GEMINI.md`
  Chat 1.

## D024 — Precision Core tỉ lệ đầu 0,36 vs 0,41 vs 0,50 — CHỜ ĐO (30/11/2026)

- **GPT đề xuất:** 36% từ giây 0 (Chat 1).
- **Gemini đề xuất:** ~41% (bullseye 18px / target 44px) (Chat 1).
- **Build hiện tại:** 50% → 30% tuyến tính (test G2 assert 0,5 ở 0s).
- **Đang chờ đo:** 0,36 vs 0,41 vs 0,50 (tỉ lệ cuối giữ 30% — D004).
- **Ngưỡng quyết định:** tỉ lệ core-hit ở bot Casual trong **30–60%**;
  <30% → core quá nhỏ, tăng tỉ lệ đầu; >60% → core quá rộng, giảm tỉ lệ đầu.
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1; `AI-CONSULTATION-GEMINI.md`
  Chat 1.

## D025 — Decoy: mô hình phạt + giới hạn cùng lúc — CHỜ ĐO (30/11/2026)

- **GPT đề xuất:** chỉ bẻ streak, không trừ điểm; tối đa 2 decoy cùng lúc
  (Chat 1).
- **Gemini đề xuất:** −200 điểm phẳng, KHÔNG bẻ streak; tối đa 1 decoy cùng
  lúc (Chat 1).
- **Build hiện tại:** −50 điểm + bẻ streak; không giới hạn cùng lúc (test G4).
- **Đang chờ đo:** 3 mô hình phạt (−50+bẻ streak vs chỉ bẻ streak vs −200
  không bẻ) × cap cùng lúc 1 vs 2 (cần bot careless — §6.3 synthesis).
- **Ngưỡng quyết định:** bot careless (5% và 10% tỉ lệ bấm decoy) mất
  **5–15%** điểm so với bot tránh decoy tuyệt đối thì chốt mô hình đó.
  Cộng thêm test người D028: >20% người mới bấm ≥1 decoy VÀ kêu khó chịu →
  chọn phương án khoan dung nhất (chỉ bẻ streak).
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1; `AI-CONSULTATION-GEMINI.md`
  Chat 1.

## D026 — Trần tổng 2,0× (Plan B) — CHỜ ĐO, CHỈ KÍCH HOẠT CÓ ĐIỀU KIỆN (30/11/2026)

- **GPT đề xuất:** trần tổng 1,6–2,0× (Chat 1).
- **Gemini đề xuất:** không có trần tổng (chỉ trần streak 3,0×) (Chat 1).
- **Build hiện tại:** không trần.
- **Đang chờ đo:** chỉ đo nếu config A (Gemini-flatten) FAIL tiêu chí C2
  (top-10% > 2,5× median). Nếu kích hoạt thì phải sửa lại tiers streak cho
  khỏi chết tier — trần 2,0× + tiers GPT hiện tại là mâu thuẫn nội bộ
  (xem `AI-SYNTHESIS-ROUND1.md` §3.2).
- **Ngưỡng quyết định:** C2 của config A. C2 pass → bỏ vĩnh viễn trần tổng.
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1; `AI-SYNTHESIS-ROUND1.md` §3.

## D027 — Reset P95 — CHỜ ĐO (30/11/2026)

- **GPT đề xuất:** giữ "<1s", thay bằng P95 đo được (Chat 1).
- **Gemini đề xuất:** ~16ms, test assert <50ms (Chat 1 + Chat 2).
- **Build hiện tại:** reset = cancel rAF + restart (~1 frame).
- **Đang chờ đo:** 20 lần reset liên tiếp trong headless Chrome (visible
  window), ghi P95 thời gian khung hình.
- **Ngưỡng quyết định:** P95 <50ms → claim được "<50ms (P95 đo được)"; nếu
  không → giữ "<1s". Không bao giờ claim "16ms" nếu chưa đo.
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1; `AI-CONSULTATION-GEMINI.md`
  Chat 1 + Chat 2.

## D028 — Test 30 người thật — CHỜ ĐO (30/11/2026)

- **GPT đề xuất:** 24/30 hiểu trong 2s; ≥50% xong 1 chain; ≤20% chạm decoy
  (Chat 1); ≥60% xong 1 chain; ≤30% chạm decoy; ≥90% biết game kết thúc
  trong 3s (Chat 2).
- **Gemini đề xuất:** video 10 người chơi thật liên tiếp (Chat 1).
- **Build hiện tại:** chưa có test người.
- **Đang chờ đo:** 30 người lạ, không hướng dẫn, chơi 1 ván daily seed bằng
  config dẫn đầu sau vòng bot.
- **Ngưỡng quyết định (hợp nhất):** **24/30 hiểu trong 2s; ≥60% xong ≥1
  chain; ≤30% chạm decoy; ≥90% biết game kết thúc trong 3s.** Fail ngưỡng
  nào → sửa đúng cơ chế đó (chain → D023; decoy → D025; hiểu luật → màn
  attract + hướng dẫn số 1→2→3).
- **Nguồn:** `AI-CONSULTATION-GPT.md` Chat 1 + Chat 2;
  `AI-CONSULTATION-GEMINI.md` Chat 1 + Chat 2.

## D029 — Nén Fast/Medium — CHỜ ĐO (quan sát của người tổng hợp, 30/11/2026)

- **GPT đề xuất:** không đề cập tỉ số Fast/Medium.
- **Gemini đề xuất:** không đề cập tỉ số Fast/Medium.
- **Build hiện tại (đo được):** Fast/Medium = 1,29× (111.592 / 86.550).
- **Đang chờ đo:** tỉ số Fast/Medium ở mọi config ứng viên (§6.2). Trần
  tổng không sửa được tỉ số này (dưới trần 2,0× còn ~1,1× — xem synthesis
  §3.2.3), vì cả hai bot đều bấm ~140/140 — khác biệt duy nhất là speed
  bonus.
- **Ngưỡng quyết định:** nếu tỉ số <1,2× ở mọi config → xem xét tăng
  SpeedMult (vd 1,5×) hoặc thêm bậc reaction <200ms. **Chỉ test, không
  chốt** — cần vòng hỏi AI tiếp theo trước khi đưa vào build.
- **Nguồn:** số đo bot Phase 1 (`PLAN.md` §7); phân tích
  `AI-SYNTHESIS-ROUND1.md` §3.2.
