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

### Tiêu chí chấp nhận (dùng chung) — CẬP NHẬT 1/12/2026 (vòng 2, D031/D035)

- **C1 — CŨ (3–10×, plain bot 100/600ms): ĐÃ NGHỈ HƯU cho test đại diện.**
  Giữ lại cho báo cáo regression. Thay bằng **C1-V2 (D031)**: paired-seed
  median Pro/Casual (bot hành vi), band **[2,0–4,0×] [Chưa xác minh]**;
  phụ Expert/Casual 1,5–3,0× (diagnostic). **LƯU Ý DỮ LIỆU (D035):**
  C1 = 1,76 đo từ `run-A.json` chạy bằng speed cũ 1,3 — KHÔNG phải C1
  config A thật (n=2 seed: 1,49). Mọi kết luận C1 phải đo lại bằng
  protocol 40 run mới trước khi áp dụng.
- **C2:** top-10% score / median ≤ 2,5× (luật Gemini).
- **C3:** hệ số trung bình hit 31–140 / hit 1–10 ≥ 1,5×.
- **C4:** người chơi mới (22–26 hit) đạt 2.000–5.000 điểm (đo bằng test người).

## D020 — Streak tiers 20 / 30 — CHỐT (30/11/2026, bằng số đo)

- **GPT đề xuất:** 14/1,40 ; 20/1,60, bỏ mốc 30 (Chat 1).
- **Gemini đề xuất:** 20/2,5 ; 30/3,0 (Chat 1).
- **Build hiện tại (trước Phase 2):** 20/3,0 ; 30/4,0.
- **Đã đo (giao thức D015: 4 level × 10 seed = 40 run/config, headless
  Chrome, window visible, 1 Chrome/worker):**
  - Config O (baseline): median 100ms 111.616 / 300ms 105.290 / 450ms
    84.882 / 600ms 66.769; C1 = 1,67 **FAIL** (band 3–10×); C2 = 1,19
    PASS; C3 = 2,91 PASS; Fast/Medium = 1,31.
  - Config A (Gemini-flatten 20/2,5 ; 30/3,0): median 100ms 86.967 /
    300ms 82.376 / 450ms 66.001 / 600ms 49.513; C1 = 1,76 **FAIL**;
    C2 = 1,21 PASS; C3 = 2,21 PASS; Fast/Medium = 1,32.
  - Bằng chứng: `tests/results/run-O.json`, `tests/results/run-A.json`.
- **Quyết định: CHỐT 20/2,5 ; 30/3,0 (config A) — áp vào build Phase 2.**
  A giảm đỉnh đúng như tổng hợp §3.3 dự tính (Fast 111.616 → 86.967,
  −22%; Slow 66.769 → 49.513, −26%); C2 gần như không đổi (1,19 → 1,21);
  C3 vẫn PASS (2,91 → 2,21).
- **C1 FAIL ở CẢ HAI config — ghi rõ, không giấu:** C1 = Fast/Slow chỉ
  1,67× (O) / 1,76× (A), dưới band 3–10×. Nguyên nhân đã xác minh từ
  hitLog: mọi bot đều giữ streak tối đa cả ván (bestCombo = số hit, không
  miss lần nào); khác biệt duy nhất giữa các level là số hit (TTL hết hạn)
  và speed bonus — nên làm phẳng tiers nén Fast và Slow gần như cùng tỉ
  lệ, C1 không cải thiện được bằng tiers. Band C1 được hiệu chuẩn trên
  spread 150/800ms của Phase 1 (6,82×); giao thức mới dùng 100/600ms nên
  tỉ số tự nhiên nhỏ hơn. Sửa C1 cần đổi TTL/speed design, ngoài phạm vi
  D020 — chuyển sang vòng hỏi AI tiếp theo cùng D029 (nén Fast/Medium).
  Không tự sửa band C1 trong task này.
- **Nguồn:** `tests/results/run-O.json` + `run-A.json`;
  `AI-SYNTHESIS-ROUND1.md` §3.3 (ước tính −22% đã khớp số đo).

## D021 — ZoneMult core 1,5 vs 1,35 — GIỮ 1,5 (30/11/2026, bằng số đo)

- **GPT đề xuất:** 1,35 (Chat 1).
- **Gemini đề xuất:** giữ 1,5 (Chat 1).
- **Build hiện tại (sau Phase 2):** 1,5 (`game.js` ZONE_MULT_CORE).
- **Đã đo:** tỉ lệ core-hit ở bot Casual là **0,67–0,73 ở MỌI config**
  (O 0,706; A 0,726; A-core36 0,700; A-core41 0,717; jitter-O 0,693) —
  không config nào rơi vào band 30–60% của ngưỡng.
- **Quyết định: GIỮ 1,5, không đổi.** Ngưỡng đã viết sai chỉ tiêu:
  ZoneMult đổi TIỀN THƯỞNG, không đổi VỊ TRÍ bấm — tỉ lệ core-hit do hình
  học (core radius vs phân bố cú bấm) quyết định, không phải hệ số nhân.
  Bot bấm đúng tâm 70% số lần (outerFrac 0,3) nên tỉ lệ core luôn ~0,70
  bất kể ZoneMult. Không có bằng chứng nào ủng hộ 1,35; việc làm phẳng
  streak ở D020 đã giảm đỉnh 22% (Fast 111.616 → 86.967), đúng mối lo
  "điểm nổ" mà GPT dùng để đề xuất 1,35. Band 30–60% chỉ đo được bằng dữ
  liệu aim của người thật (D028), không đo được bằng bot này.
- **Nguồn:** `tests/results/run-O.json`, `run-A.json`,
  `run-A-core36.json`, `run-A-core41.json`, `run-jitter-O.json`.

## D022 — SpeedMult + ngưỡng 350ms vs 450ms — CHỐT 1,15/<450ms (30/11/2026, bằng số đo)

- **GPT đề xuất:** 1,15 nếu <450ms (Chat 1).
- **Gemini đề xuất:** giữ 1,3 nếu <350ms; riêng Overdrive <400ms (Chat 1).
- **Build hiện tại (sau Phase 2):** 1,15 nếu <450ms (`game.js`
  SPEED_FAST_MS 450, SPEED_MULT_FAST 1,15; test G1).
- **Đã đo (bot jitter, reaction ~N(450,100)ms, 10 seed, Casual):**
  config O (1,3/<350ms): chỉ **9,1%** hit được speed bonus (<350ms) —
  dưới ngưỡng 20% của luật quyết định → ngưỡng 350ms quá gắt với người
  chơi Casual (phản ứng trung bình 450ms). Config A-speed450
  (1,15/<450ms): **35,3%** hit được bonus — trong vùng hợp lý 20–60%.
  Bằng chứng: `tests/results/run-jitter-O.json`,
  `run-jitter-A-speed450.json`.
- **Quyết định: CHỐT 1,15 nếu <450ms (cặp của GPT), đã áp vào build.**
  Kiểm chứng trên build đã áp: bot jitter 2 seed cho 44,4% hit được bonus
  (`tests/results/verify-adopted-jitter.json`).
- **Nguồn:** `tests/results/run-jitter-O.json`,
  `run-jitter-A-speed450.json`, `verify-adopted-jitter.json`.

## D023 — Chain: deadline / radius / tần suất / gate — ĐÃ ĐO, KHÔNG CHỐT BẰNG CÁC BIẾN THỂ NÀY (30/11/2026)

- **GPT đề xuất:** deadline 4,5s; radius 38px; bonus 1,25×; mỗi 8 target,
  tối đa 3 chuỗi/ván; hướng dẫn số 1→2→3 ở lần đầu (Chat 1).
- **Gemini đề xuất:** deadline 3,5s; radius 36px; bonus giữ 1,5×; mỗi 4–5
  target; khoảng cách node tối đa 100px; kích hoạt từ hit thứ 5, tắt sau
  45s (Chat 1).
- **Build hiện tại (sau Phase 2):** giữ nguyên deadline 3,2s; radius 34px;
  bonus 1,5×; mỗi 3–4 spawn; không gate (test G3).
- **Đã đo (bot chain-delay-fast 150–250ms, Casual, 10 seed mỗi biến thể):**
  tỉ lệ hoàn thành chain — baseline A **0,087**; deadline 3,5s **0,043**;
  deadline 4,5s **0,043**; radius 38px **0,044**; tần suất 4–5 **0,081**;
  tần suất 8 **0,091**; gate (hit #5 + tắt sau 45s) **0,063**. Baseline
  chain-delay 300–500ms (đúng §6.3): **0,000** trên 10 seed (~230 chuỗi
  thử, 0 hoàn thành). **Không biến thể nào chạm band 40–55%.**
- **Quyết định: KHÔNG chốt biến thể nào.** Nguyên nhân đã xác minh (F-02):
  ràng buộc thật là **TTL của target (550–950ms)**, không phải deadline
  3,2s — cú bấm thứ 3 tới lúc ~900ms (nhịp nhanh) hoặc ~1300ms (nhịp
  300–500ms) thì target đã biến mất. Mọi núm deadline/radius/tần suất/gate
  đều không đụng TTL nên không thể đưa tỉ lệ hoàn thành vào band. Áp luật
  Gemini "<30% → nới deadline +0,5s / +2px" một cách máy móc sẽ là sửa sai
  nguyên nhân. **Cần đổi TTL của chain target** — quyết định mới, chuyển
  sang vòng hỏi AI tiếp theo, không tự đổi trong Phase 2. Giữ nguyên thông
  số chain hiện tại cho tới lúc đó.
- **CẬP NHẬT 1/12/2026 (vòng 2 — D030):** hướng sửa đã chốt ở D030 (sinh
  tuần tự, TTL node 1.800→1.400ms, deadline 2,6s, band 45–60%). Entry D023
  này giữ nguyên làm lịch sử đo; mọi việc tiếp theo theo D030.
- **Nguồn:** `tests/results/run-C-A-baseline.json`,
  `run-C-A-baseline-fast.json`, `run-C-deadline35.json`,
  `run-C-deadline45.json`, `run-C-radius38.json`, `run-C-freq45.json`,
  `run-C-freq8.json`, `run-C-gate.json`; `docs/FAILURE_LOG.md` F-02.

## D024 — Precision Core tỉ lệ đầu 0,36 vs 0,41 vs 0,50 — GIỮ 50%→30% (30/11/2026, bằng số đo)

- **GPT đề xuất:** 36% từ giây 0 (Chat 1).
- **Gemini đề xuất:** ~41% (bullseye 18px / target 44px) (Chat 1).
- **Build hiện tại (sau Phase 2):** 50% → 30% tuyến tính (test G2).
- **Đã đo:** tỉ lệ core-hit ở bot Casual — 50% (baseline A) **0,726**;
  36% **0,700**; 41% **0,717**. Đổi tỉ lệ đầu 50%→36% chỉ nhích tỉ lệ
  0,026; 41% còn cao hơn 36% (không đơn điệu = nhiễu). Tất cả đều trên
  band 30–60%.
- **Quyết định: GIỮ 50%→30%, không đổi.** Núm tỉ lệ đầu quá yếu để phân
  biệt (bot bấm đúng tâm 70% số lần nên core-hit luôn ~0,70 bất kể tỉ lệ
  đầu trong 36–50%). Band 30–60% chỉ đo được bằng dữ liệu aim của người
  thật (D028). Không có bằng chứng nào ủng hộ 36% hay 41% hơn 50%.
- **Nguồn:** `tests/results/run-A.json`, `run-A-core36.json`,
  `run-A-core41.json`.

## D025 — Decoy: mô hình phạt + giới hạn cùng lúc — CHỐT GIỮ PHẠT, CAP 2 (30/11/2026, bằng số đo)

- **GPT đề xuất:** chỉ bẻ streak, không trừ điểm; tối đa 2 decoy cùng lúc
  (Chat 1).
- **Gemini đề xuất:** −200 điểm phẳng, KHÔNG bẻ streak; tối đa 1 decoy cùng
  lúc (Chat 1).
- **Build hiện tại (sau Phase 2):** −50 điểm + bẻ streak; tối đa 2 decoy
  cùng lúc (`game.js` DECOY_MAX_ALIVE = 2; test G4).
- **Đã đo (bot careless, Casual, 10 seed; loss = median theo seed so với
  bot sạch config A cùng seed):**
  - Chỉ bẻ streak, không trừ điểm (pen0): c5 **2,5%**, c10 **5,9%**.
  - −200 phẳng, không bẻ streak (pen200): c5 **1,6%**, c10 **0,5%**.
  - −50 + bẻ streak, cap 1 (cap1): c5 **−0,1%**, c10 **3,6%**.
  - −50 + bẻ streak, cap 2 (cap2): c5 **1,7%**, c10 **5,7%**.
  - Lưu ý: ở c5, median số decoy bị bấm = 0 ở mọi mô hình (kỳ vọng chỉ
    ~0,5 lần/ván) nên c5 thiếu lực phân biệt; c10 mới là mức đo có ý nghĩa.
- **Quyết định: GIỮ phạt −50 + bẻ streak (hiện tại), áp CAP 2.**
  Ở mức đo có ý nghĩa (c10), cap2 (5,7%) và pen0 (5,9%) đều trong band
  5–15%; cap1 (3,6%) dưới band; pen200 (0,5%) quá yếu — decoy gần như
  không còn tác dụng nên **loại pen200**. Pen0 cũng trong band nhưng bỏ
  phạt điểm mà không có lợi ích đo được hơn phạt hiện tại + cap2, nên
  không đổi phạt (không có bằng chứng thì giữ nguyên — D019). Cap 2 là đề
  xuất của GPT, đo được trong band, đồng thời giới hạn decoy che màn hình.
  Điều khoản test người vẫn mở: nếu D028 cho thấy >20% người mới bấm ≥1
  decoy VÀ kêu khó chịu → xét lại phương án khoan dung nhất (pen0).
- **Nguồn:** `tests/results/run-D-pen0-c5.json`, `run-D-pen0-c10.json`,
  `run-D-pen200-c5.json`, `run-D-pen200-c10.json`,
  `run-D-cap1-c5.json`, `run-D-cap1-c10.json`, `run-D-cap2-c5.json`,
  `run-D-cap2-c10.json` (phân tích sửa baseline F-03 trong
  `tests/analyze-sweeps.mjs`).

## D026 — Trần tổng 2,0× (Plan B) — ĐÃ ĐO, LOẠI VĨNH VIỄN (30/11/2026)

- **GPT đề xuất:** trần tổng 1,6–2,0× (Chat 1).
- **Gemini đề xuất:** không có trần tổng (chỉ trần streak 3,0×) (Chat 1).
- **Build hiện tại:** không trần.
- **Đã đo (config B = GPT-cap đầy đủ: tiers GPT + zone 1,35 + speed
  1,15/<450ms + trần tổng 2,0× + chain 1,25×/4,5s/38px/mỗi 8; 40 run):**
  median 100ms 23.692 / 300ms 23.638 / 450ms 22.287 / 600ms 17.590;
  C1 = 1,35 FAIL; C2 = 1,06 PASS; **C3 = 1,25 FAIL** (band ≥1,5×);
  Fast/Medium = **1,06×** (gần như không tách được Perfect khỏi Casual).
  Bằng chứng: `tests/results/run-B.json`. Con số khớp dự tính
  `AI-SYNTHESIS-ROUND1.md` §3.2 (C3 ≈ 1,14× dự tính vs 1,25× đo được —
  cùng kết luận FAIL).
- **Quyết định: LOẠI VĨNH VIỄN trần tổng 2,0×.** Trần tổng giết tiến
  trình streak (C3 FAIL) và xóa tách kỹ năng (Fast/Medium 1,06×) đúng như
  phân tích §3.2 đã cảnh báo. Không đo lại, không đưa trở lại làm Plan B.
- **Nguồn:** `tests/results/run-B.json`;
  `AI-SYNTHESIS-ROUND1.md` §3.2.

## D027 — Reset P95 — CHỐT (30/11/2026, bằng số đo)

- **GPT đề xuất:** giữ "<1s", thay bằng P95 đo được (Chat 1).
- **Gemini đề xuất:** ~16ms, test assert <50ms (Chat 1 + Chat 2).
- **Build hiện tại:** reset = cancel rAF + restart (~1 frame).
- **Đã đo:** 20 lần reset liên tiếp trong headless Chrome (visible
  window): click `#btn-daily` giữa ván → 2 rAF tick. Median **30,8ms**,
  P95 **32,3ms**, max 32,3ms. Bằng chứng: `tests/results/reset-p95.json`
  (script `tests/reset-p95.mjs`).
- **Quyết định: claim được "<50ms (P95 đo được)".** P95 32,3ms < 50ms.
  Không bao giờ claim "16ms" (số đó là của Gemini, chưa từng đo).
- **Nguồn:** `tests/results/reset-p95.json`.

## D028 — Test 30 người thật — CHỜ ĐO (30/11/2026; THIẾT KẾ THỐNG NHẤT 1/12/2026 — D032)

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
- **THIẾT KẾ THỐNG NHẤT (vòng 2, xem D032 — chi tiết đầy đủ ở đó):**
  2 wave 30+30 (Wave 1 baseline ngay, Wave 2 sau fix D030); gating 5 metric
  (hiểu 24/30 cả-3-điều-kiện, biết kết thúc 27/30, chain Wave 2 18/30 +
  per-attempt 45–60%, decoy D2 ≤3/30, C4 ≥90% nếu subset ≥10 người);
  script KHÔNG hướng dẫn của GPT (script Gemini chứa "click the targets"
  → ô nhiễm metric hiểu-2s, đã bác); recruiting 10 gamer / 15 casual /
  5 non-gamer, tuổi 16–65; màn 24" 1080p + chuột wired 1000 DPI,
  leaderboard nghiêng 15–20°; ~2 phút/người (60 phút/wave/trạm); video 10
  người liên tiếp (tay + màn hình, ≥3 clip screen-capture, có người gặp khó).
  Chuỗi/vòng đo lại ≈22 (không phải 35–46) nên per-attempt mới là chỉ số
  ràng buộc, per-person chỉ là sanity check (D035).

## D029 — Nén Fast/Medium — CHỜ ĐO (quan sát của người tổng hợp, 30/11/2026; CẬP NHẬT 1/12/2026 — D033: TRẠNG THÁI CHƯA GIẢI QUYẾT)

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
- **CẬP NHẬT VÒNG 2 (1/12/2026):** cả 2 AI (trên số cũ 1,32×) đều nói
  không cần can thiệp — nhưng số cũ đo bằng speed 1,3 (D035). Số thật
  config A (n=2 seed, `verify-adopted.json`) là **1,19× < trigger 1,2×**.
  **Trạng thái: CHƯA GIẢI QUYẾT — chạy lại protocol 40 run trước, không
  áp widening nào.** Nếu protocol mới xác nhận <1,2× → thí nghiệm duy nhất
  là SpeedMult tuyến tính liên tục của Gemini
  `clamp(1,0 + 0,45×(450−rt)/250, 1,0, 1,45)` (dự kiến ~1,66×, C1
  →~2,21×) [Chưa xác minh]; tier <200ms 1,35× của GPT làm fallback;
  flick-distance KHÔNG vào scoring; accuracy bonus hoãn Phase 4; cap tổng
  vĩnh viễn loại (D026). Band: plain-bot 1,20–1,60× (GPT) làm gate bot;
  human 1,6–2,5× (Gemini) [Chưa xác minh] làm mục tiêu test người.

---

## VÒNG 2 — QUYẾT ĐỊNH MỚI (1/12/2026)

Tổng hợp đầy đủ: `docs/AI-SYNTHESIS-ROUND2.md`. Nguồn: GPT Chat 1–4
(`AI-CONSULTATION-ROUND2-GPT.md`) + Gemini Chat 1–4
(`AI-CONSULTATION-ROUND2-GEMINI.md`).

## D030 — Chain fix: sinh tuần tự + TTL node 1.800→1.400ms, deadline 2,6s — CHỜ ĐO (1/12/2026)

- **GPT Chat 1 đề xuất:** sinh tuần tự + TTL freeze; TTL node 1.800→1.400ms
  ramp, deadline 2,6s, band 35–55% (chain-delay bot); UX: đường nối + pulse
  node active + text "CHAIN 1/3 → 2/3 → COMPLETE!".
- **Gemini Chat 1 đề xuất:** TTL phẳng riêng 1.700ms + 200ms refresh/hit
  (→1.900→2.100ms), giữ deadline 3,2s, band 50–70%; UX: nhãn nổi
  "CHAIN ×1,5" ở tâm chain 3s.
- **GPT Chat 4 đề xuất:** sinh tuần tự, TTL cố định 1.000ms/node, giữ
  deadline 3,2s, gate bot human-paced ≥90% — **đã bác**: Chat 4 tự khai
  không có D023/PLAN.md nên số 1.000ms không có căn cứ đo; gate 90% mâu
  thuẫn nội bộ với Chat 1 (35–55%) và không biến thể nào đo được vượt 9,1%.
- **Quyết định: CHỌN sinh tuần tự (GPT Chat 1).** Node 2 chỉ spawn sau khi
  node 1 bị bấm, node 3 sau node 2; TTL node **1.800→1.400ms ramp tuyến
  tính (−22%)**; deadline **2,6s**; giữ 3 node, tần suất every 3–4 spawns,
  bonus 1,5×; chain nodes **không tính vào cap max-6-alive**. UX: pulse
  node active + progress text "CHAIN 1/3 → 2/3 → COMPLETE! +X" + nhãn
  "CHAIN ×1,5" khi hoàn thành + trail line mờ từ node vừa bấm tới node mới.
  Lý do: cả 3 nguồn đồng ý về cơ chế sinh tuần tự; 1.800→1.400ms có biên
  an toàn gấp đôi 1.000ms (bot Slow 600ms: 3×600=1.800ms < 2,6s; mỗi node
  ≤1.000ms < TTL 1.400ms cuối ván) mà vẫn giữ căng ở Overdrive; ramp
  −22% là "shrink slowly" so với global −42% (đúng nguyên tắc Gemini:
  không double-punish).
- **Band mục tiêu: 45–60% (chain-delay bot), sweet spot 50–55%**
  [Chưa xác minh] — vùng giao GPT 35–55% ∩ Gemini 50–70% = 50–55%, mở
  rộng thành band adopt. Quy tắc: <30% REJECT (TTL +200ms hoặc deadline
  +0,2s); 30–45% ADJUST (TTL +100ms); **45–60% ADOPT**; 60–70% TIGHTEN
  (TTL −100ms); >70% TIGHTEN mạnh (TTL −200ms hoặc every 5–6).
- **Gate kèm:** C2 ≤2,5× (vượt → giảm bonus 1,5×→1,3×); C3 ≥1,5×;
  Fast/Medium ≥1,20×; test UX 5 người (screenshot, ≥4/5 nói đúng
  "hit 1, then 2, then 3").
- **Không đổi:** global TTL 950→550ms (cả 2 bên REJECT sửa global);
  bonus 1,5× (audit sau fix, giảm nếu share >25% hoặc C2 fail).
- **Fallback theo thứ tự:** (1) Gemini flat TTL 1.700ms + 200ms refresh,
  giữ 3,2s (nếu sinh tuần tự quá phức tạp hoặc mất cảm giác pre-aim);
  (2) chain 2 node (nếu 3 node fail 2 vòng tuning); (3) **cắt Chain** nếu
  <15% sau 2 vòng tuning. Thứ tự cắt Chain → Decoy giữ nguyên (D011).
- **Đang chờ đo:** 30 run chain-delay + 40 run full protocol sau khi áp fix;
  số đo đối chiếu band 45–60% + gate C2/C3/Fast-Medium.
- **Nguồn:** `AI-CONSULTATION-ROUND2-GPT.md` Chat 1 + Chat 4;
  `AI-CONSULTATION-ROUND2-GEMINI.md` Chat 1; `AI-SYNTHESIS-ROUND2.md` §2.

## D031 — C1 mới: C1-V2 paired-seed Pro/Casual (behavioral), band 2,0–4,0× — CHỜ ĐO (1/12/2026)

- **GPT Chat 2 đề xuất (D020-R2):** C1-V2 = median theo seed của (median
  Expert / median Casual), band **1,50–3,00×** [Unverified]; bot Expert
  250±60 / Experienced 350±80 / Casual 450±100 / Beginner 600±120;
  protocol 30 seed × 3 reps = 360 run + 40 regression; bootstrap 95% CI
  (10.000 resamples); FLOOR_FAILURE khi Casual median ≤0.
- **Gemini Chat 2 đề xuất (C1_beh):** Median(Pro) / Median(Casual), band
  **2,2–5,0×** [Unverified]; bot 4 tier hành vi (Pro 200ms σ30, bullseye
  85%, decoy 0%; Skilled 300ms σ50, 65%, 2%; Medium 450ms σ100, 40%, 5%;
  Casual 600ms σ120, 25%, 10%); protocol 4 tier × 10 seed = 40 run;
  hiệu chuẩn bot bằng 6–10 round người thật trước.
- **Điểm chung cả 2 bên:** band + metric cũ đều sai; giữ config A tạm thời;
  100ms không thực tế (đổi tên Oracle); không cap, không sửa TTL/speed để
  chiều C1 cũ; cần thí nghiệm phân rã trước.
- **Quyết định: MỘT metric duy nhất — C1-V2 (paired-seed, estimator của
  GPT) trên quần thể bot hành vi (tier của Gemini).** Band **2,0–4,0×**
  cho cặp Pro/Casual [Unverified] (vùng giao có lý: sàn 2,0 — dưới 2,0
  leaderboard phẳng; trần 4,0 — trên 4,0 casual nản; GPT Chat 4: >3,5×
  human cần validation). Theo dõi phụ: Expert/Casual band 1,5–3,0×
  (diagnostic, không gating).
- **Protocol: 4 tier × 10 seed × 3 reps = 120 run** + 40 run plain
  regression (giữ suite gốc D015). CI 95% bootstrap 10.000 lần; CI nằm
  trọn trong band → pass; chồng lấn biên → tăng lên 60 seed; nằm dưới →
  điều tra nén; nằm trên → điều tra thừa; Casual median ≤0 →
  FLOOR_FAILURE; C2/C3 fail → không duyệt.
- **Hiệu chuẩn trước khi khóa bot:** 6–10 round người thật (≥2 FPS player,
  ≥3 non-gamer) đo reaction mean/SD, bullseye %, decoy rate → chỉnh tier
  theo quartile quan sát. Pilot 24 người/72 round (GPT) làm sau, gộp D028
  Wave 1 nếu còn thời gian.
- **Ngoài band thì làm gì:** <2,0× → tăng ZoneMult 1,5→1,75 hoặc SpeedMult
  1,15→1,25 **trước khi đụng TTL**; >4,0× → làm mềm decoy (tụt 1 tier
  streak thay vì reset) hoặc nâng Overdrive min TTL 550→600ms.
- **Thí nghiệm phân rã (bắt buộc, trên log MỚI — xem D035):** GPT A0–A6
  (A0 gốc; A1 chỉ đếm hit; A2 replay bỏ speed; A3 replay bỏ streak; A4
  replay bỏ chain; A5 build tắt expiry; A6 log missed-opportunity theo lý
  do) + Gemini 5-factor (C1 = Hits × Zone × Speed × Streak × Chain).
  Quy tắc attribution: yếu tố chi phối nếu >50% log-gap dương. **Dự đoán
  cần kiểm:** trên log mới speed còn ~25% (1,15), hits ~44% — không yếu
  tố nào vượt 50% một mình.
- **Đang chờ đo:** hiệu chuẩn 6–10 round người → khóa tier → chạy 120 run.
- **Nguồn:** `AI-CONSULTATION-ROUND2-GPT.md` Chat 2;
  `AI-CONSULTATION-ROUND2-GEMINI.md` Chat 2; `AI-SYNTHESIS-ROUND2.md` §3.

## D032 — D028 thiết kế thống nhất: 2 wave 30+30, gating 5 metric — CHỜ ĐO (1/12/2026)

- **GPT Chat 3 đề xuất:** 2 wave 30+30; gating gồm C4; script không hướng
  dẫn; hiểu = CẢ 3 điều kiện; recruiting 10/15/5 trẻ 10–15; chuột 1000 DPI;
  leaderboard nghiêng 15–20°; 3,5 phút/người (105 phút/wave).
- **Gemini Chat 3 đề xuất:** 2 wave 15+15; gating chỉ hiểu + biết kết thúc;
  script "Click the targets as fast as you can"; hiểu = ≥2/3 tín hiệu;
  recruiting 10/15/5 non-gamer, tuổi 16–45 (gồm 2–3 người 40+); chuột
  800 DPI; leaderboard cách 2–3m nghiêng 30°; ~2 phút/người (60 phút/wave).
- **Điểm chung:** 2 wave (Wave 1 baseline ngay, không chờ fix); Wilson CI
  n=30 ≈ ±18pp; decoy tách D1/D2; quay 10 người liên tiếp.
- **Quyết định (chi tiết đầy đủ ở `AI-SYNTHESIS-ROUND2.md` §4):**
  - **Wave: 30+30** (15+15 cho CI ±25pp, không đủ gating); recruit 40,
    dùng 30 đầu đủ điều kiện.
  - **Gating 5 metric:** hiểu ≥24/30 (CẢ 3: first correct click ≤2,0s +
    ≥3 valid hit trong 10s đầu + mô tả đúng loop sau ván); biết kết thúc
    ≥27/30 trong 3s; chain Wave 2 ≥18/30 hoàn thành ≥1 + **per-attempt
    45–60% (binding — §1.3 chứng minh per-person yếu)**; decoy D2 ≤3/30
    chạm ≥2 lần (D1 ≤30% diagnostic); C4 ≥90% trong band (chỉ gating khi
    subset 22–26 hit ≥10 người).
  - **Script: của GPT (không hướng dẫn)** — script Gemini chứa "click the
    targets" → ô nhiễm metric hiểu-2s (lỗi phương pháp, đã bác). Giữ 3 câu
    hỏi sau ván của Gemini.
  - **Recruiting: 10 gamer / 15 casual / 5 non-gamer**, tuổi 16–65, gồm
    2–3 người 40+; trẻ em chỉ khi event cho phép + có phụ huynh (nếu
    không +5 casual). Loại trừ bạn bè/đồng nghiệp/bất kỳ ai đã thấy game.
  - **Booth:** màn 24" 1920×1080; chuột wired 1000 DPI; leaderboard
    trên/cạnh nghiêng 15–20° (không trong tầm nhìn thẳng); operator 1,5m
    bên cạnh. **~2 phút/người → 60 phút/wave/trạm.**
  - **Freeze:** tất cả gate pass → freeze; 1 metric fail → tune 1 núm +
    test lại 10 người mới; 2 fail hoặc 1 fail 2 lần → redesign/cắt.
    Bảng núm: hiểu 20–23 → target +10% hoặc pulse "CLICK THE TARGETS"
    1s; chain 12–17/30 → TTL +200ms; decoy 31–50% → tối + vòng đứt nét;
    newcomer median <2.000 → Overdrive TTL floor 550→600ms.
  - **Video:** 10 người liên tiếp, tay + màn hình, mặt chỉ khi consent
    bằng văn bản, ≥3 clip screen-capture, có người gặp khó, báo số thật
    kèm Wilson CI. Trẻ <16 không quay mặt nếu không có phụ huynh + consent
    văn bản.
  - **Giữa 2 wave chỉ đổi chain fix (D030) + UX chain kèm theo**; subject
    Wave 2 phải là người MỚI hoàn toàn.
- **Đang chờ đo:** Wave 1 baseline (sau khi có telemetry schema + observer
  form — Round 3 Pack 3).
- **Nguồn:** `AI-CONSULTATION-ROUND2-GPT.md` Chat 3;
  `AI-CONSULTATION-ROUND2-GEMINI.md` Chat 3; `AI-SYNTHESIS-ROUND2.md` §4.

## D033 — D029: CHƯA GIẢI QUYẾT — chạy lại protocol 40 run trước khi widening — CHỜ ĐO (1/12/2026)

- Xem cập nhật trong entry D029 phía trên (trạng thái + ứng viên widening
  + band). Ghi riêng ở đây để theo dõi: **không áp widening nào cho tới
  khi protocol 40 run mới chạy xong.** Nếu xác nhận Fast/Medium <1,2× →
  thí nghiệm duy nhất SpeedMult tuyến tính liên tục của Gemini
  `clamp(1,0 + 0,45×(450−rt)/250, 1,0, 1,45)` [Chưa xác minh]; tier
  <200ms 1,35× của GPT làm fallback; flick-distance KHÔNG vào scoring;
  accuracy bonus hoãn Phase 4; cap tổng vĩnh viễn loại (D026).
- **Nguồn:** `AI-CONSULTATION-ROUND2-GPT.md` Chat 4;
  `AI-CONSULTATION-ROUND2-GEMINI.md` Chat 4; `AI-SYNTHESIS-ROUND2.md` §5.

## D034 — Phase 3: thứ tự polish 10 hạng mục, 7,0 ngày — CHỐT THỨ TỰ/NGÂN SÁCH (1/12/2026)

- **GPT Chat 4 đề xuất:** Accessibility 1,25d → Scouting 1d → Leaderboard
  0,75d → Judge-path 1d → Desktop/mobile 0,75d → Attract 0,5d → GIF +
  video 1d → WebStorm 0,25d → Audio 0,25d → Contingency 0,25d.
- **Gemini Chat 4 đề xuất:** Scouting 1d → Leaderboard 1d → WebStorm 0,5d
  → Accessibility 0,75d → Judge-path 0,75d → GIF 0,5d → Attract 0,5d →
  Audio 0,5d → Mobile 0,5d + Video/triage 1d.
- **Quyết định (gộp cả 2 — chi tiết ở `AI-SYNTHESIS-ROUND2.md` §5):**
  1. Scouting report + personal progress — 1,0d
  2. Leaderboard screen — 1,0d
  3. Accessibility + core gameplay — 1,0d
  4. JUDGE-PATH-TEST.md + regression — 0,75d
  5. WebStorm inspection report — 0,5d
  6. Gameplay GIF — 0,5d
  7. Attract mode polish — 0,5d
  8. Audio refinement — 0,25d
  9. Mobile testing — 0,5d
  + Rough-cut video + bug triage — 1,0d
  **Tổng 7,0 ngày (14–20/12).**
- **Thứ tự cắt khi thiếu giờ:** audio extras → particles → attract
  elaborate → extra charts → mobile deep test (giữ check 30 phút no-crash)
  → scoring experiments → **Chain (nếu D030 fail)** → **Decoy**.
- **Video rough-cut: storyboard 110s của GPT** (ván 60s đầy đủ không cắt)
  với **6 checkpoint của Gemini** làm checklist nội dung (attract→start;
  core loop + chain + decoy + Overdrive; scouting; dual-screen offline;
  seed + streak; reset). **Chỉ quay sau fix D030** (checkpoint chain
  hoàn thành không quay được với chain 0% hiện tại — không dựng chain giả).
- **Nguồn:** `AI-CONSULTATION-ROUND2-GPT.md` Chat 4;
  `AI-CONSULTATION-ROUND2-GEMINI.md` Chat 4; `AI-SYNTHESIS-ROUND2.md` §5.
  Cập nhật `docs/PLAN.md` Phase 3 theo thứ tự này.

## D035 — Sửa dữ liệu (data-integrity): run-O/run-A KHÔNG phải median config A thật — CHỐT (1/12/2026, bằng số đo)

- **Phát hiện (kiểm chứng từ log + diff, xem `AI-SYNTHESIS-ROUND2.md`
  §1.2):** `run-O.json` (14:15) và `run-A.json` (14:31) chạy bằng hằng số
  speed **Phase 1 (1,3, ngưỡng 350ms)**, không phải config A (1,15/<450ms).
  Bằng chứng: implied speed multiplier từ log — run-A level 100ms →
  1,302 (1,297–1,304); run-O 100ms → 1,685 (giải thích bằng streak cap
  4,0×: 1,685/1,29 ≈ 1,306); `verify-adopted.json` 16:38 → 1,149 (đúng
  config A). Nguyên nhân: diff đổi `SPEED_MULT_FAST 1,3→1,15` áp vào
  `game.js` defaults sau các sweep; sweep chỉ override `streakTiers`
  qua `?cfg=`, không override speed.
- **Số đúng:**
  - Median "config A" trích trong pack vòng 2 (86.967 / 82.376 / 66.001 /
    49.513; C1 1,76; Fast/Medium 1,32) là **số speed cũ, không dùng làm
    baseline config A nữa**.
  - Config A thật (`verify-adopted.json`, chỉ **n=2 seed** — mẫu quá nhỏ):
    **79.437 / 78.995 / 66.932 / 53.276; C1 1,49; Fast/Medium 1,19**;
    C2 1,10 PASS; C3 2,17 PASS.
  - Trần ~136.000 là trần lý thuyết **Phase 1**; trần config A tính lại
    ≈ 90.000–99.000 (max run đo được 90.105; median Fast ≈ 97% trần).
  - **D020 không bị ảnh hưởng** (O→A chỉ khác streak tiers, cùng speed 1,3).
- **Chuỗi/vòng ≈ 22 (16–24), không phải 35–46** (đo từ `run-A.json`:
  chainAttempts mean 21,6). Cả 2 AI đều tính sai ~1,7× (lấy ~140 hit làm
  số spawn event; thực tế ~99 event/vòng). Hệ quả: gate per-person D028
  yếu (P(≥1) = 0,68 ở p=0,05; 0,90 ở p=0,10) — **per-attempt mới là chỉ
  số ràng buộc**.
- **Phân rã C1 = 1,76× (run-A, speed cũ 1,3):** Hits 1,282 (**44%**) ×
  Speed 1,30 (**46%**) × Zone 1,015 (2%) × Streak 1,022 (4%) × Chain
  1,002 (0,4%), residual **1,7%**. **Câu đố residual ~13% ĐÃ GIẢI** — đó
  chính là hằng số speed cũ (dùng 1,15 giả định thì residual 14,9%,
  tái tạo per-hit sai median 5,2%; dùng 1,30 thì sai chỉ 0,3%).
  Giả thuyết "TTL expiry cuối ván giải thích ~1,5×" của Gemini **bị bác**
  làm yếu tố chi phối (TTL chỉ <600ms ở 7,5s cuối); hit gap là queueing
  spawn-interval-vs-cycle-time + expiry cuối ván gộp lại — tỉ lệ chính
  xác chờ A6. Streak saturation có thật nhưng chỉ 4%.
- **Hành động bắt buộc:** chạy lại **protocol 40 run đầy đủ trên build
  hiện tại** trước mọi kết luận C1/D029/D030. Không dùng run-A/run-O làm
  baseline config A.
- **Nguồn:** `tests/results/run-O.json`, `run-A.json`,
  `verify-adopted.json`, `run-C-A-baseline*.json`,
  `docs/diffs/phase2-tuning-instrumentation.diff`; `game.js:202,314,371`;
  `AI-SYNTHESIS-ROUND2.md` §1.

## D036 — Không claim offline cold-start khi chưa chứng minh — CHỐT (1/12/2026)

- **GPT Chat 4 lưu ý:** GitHub Pages hosting ≠ offline gameplay. Không
  tuyên bố hỗ trợ cold-start offline trừ khi đã chứng minh được. Checkpoint
  video của Gemini ("DevTools Offline checked") chỉ chứng minh
  offline-after-load.
- **Quyết định:** **Không claim offline cold-start** trong README/video/
  bài nộp. JUDGE-PATH-TEST.md (D034 item 4) phải test cả **offline reload**
  (full reload khi mất mạng), không chỉ offline-after-load.
- **Nguồn:** `AI-CONSULTATION-ROUND2-GPT.md` Chat 4;
  `AI-CONSULTATION-ROUND2-GEMINI.md` Chat 4; `AI-SYNTHESIS-ROUND2.md` §5.
