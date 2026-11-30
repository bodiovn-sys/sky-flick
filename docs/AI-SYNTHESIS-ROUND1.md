# TỔNG HỢP HỘI TỤ — GPT + GEMINI VÒNG 1 (Sky Flick)

- **Ngày tổng hợp:** 30/11/2026.
- **Nguồn:**
  - GPT vòng 1 (GPT-6.2, reasoning High, 08:42–08:56 30/11, 3 chat):
    `docs/AI-CONSULTATION-GPT.md` —
    Chat 1 https://chatgpt.com/c/6b0cd4b3-5d98-83ec-8d01-40064d690be9,
    Chat 2 https://chatgpt.com/c/6b0cd5aa-786c-83ec-a59c-43a8aa014fa2,
    Chat 3 https://chatgpt.com/c/6b0cd6ba-6294-83ec-9a3c-0ae29456913d.
  - Gemini vòng 1 (Gemini Neon, 3 chat xong 10:17 30/11):
    `docs/AI-CONSULTATION-GEMINI.md` —
    Chat 1 https://gemini.google.com/app/0bb6fe07331669c4,
    Chat 2 https://gemini.google.com/app/2b76eeb2d10a544e,
    Chat 3 https://gemini.google.com/app/b728428852697d0b.
  - Build Phase 1 (đã kiểm chứng 30/11): `game.js` (887 dòng),
    `tests/game.test.cjs` (18/18 pass), `tests/bot-playtest.mjs`,
    `docs/PLAN.md` §7.
- **Quy tắc tổng hợp (theo `BAI-HOC.md`):** chỉ điểm HỘI TỤ của cả hai AI mới là
  lõi đáng tin; đề xuất một phía phải kiểm chứng bằng thực tế (bot playtest /
  test thật / test người dùng) trước khi đưa vào repo, video hay bài nộp. Mọi
  hằng số chưa đo đều ghi rõ **CHƯA KIỂM CHỨNG**.
- **Phạm vi file này:** chỉ tổng hợp + tài liệu. KHÔNG sửa `game.js` hay test.
  Mọi thay đổi tuning đều đi qua plan đo ở §6 rồi mới vào build Phase 2.
- **KHÔNG copy Frenzy:** golden target, "FRENZY", Track mode, 4 modes là
  signature của đối thủ — không đề xuất, không đưa vào quyết định nào dưới đây.

---

## 1. SỐ ĐO THẬT PHASE 1 — MỐC CHUẨN DUY NHẤT ĐƯỢC TIN

Bot playtest 30/11, cùng một daily seed, chạy trong trình duyệt thật
(2 window visible, đúng topology booth), bot tránh decoy hoàn hảo, bấm
chain theo thứ tự DOM, `outerFrac` 0.3 (30% cú bấm nhắm vành ngoài):

| Bot (delay) | Điểm | Hit | Chain bonus | Tỉ lệ chain bonus |
|---|---|---|---|---|
| Fast 150ms | **111.592** | 140/140 | +22.183 | 19,9% |
| Medium 400ms | **86.550** | 139/140 | +17.550 | 20,3% |
| Slow 800ms | **16.363** | 38/140 | +2.788 | 17,0% |

- Mỗi ván: 140 target, 23 chain, 14 decoy. Sequence spawn giống hệt cả 3 lần
  (determinism đã kiểm trong trình duyệt thật).
- Tỉ số đo được: Fast/Medium = **1,29×**; Fast/Slow = **6,82×**;
  Medium/Slow = **5,29×**.
- Ngưỡng 350ms tách Fast/Medium sạch. TTL (550–950ms) mới là ràng buộc thật
  của chain, không phải deadline 3,2s.
- Điểm trung bình mỗi hit (Fast, chưa tính chain bonus): 89.409 / 140 ≈ 639,
  tức hệ số trung bình ≈ **6,39×** — gần trần lý thuyết 7,8×.

### 1.1 Vì sao điểm đo được cao hơn kỳ vọng của CẢ HAI AI

| | Kỳ vọng | Số đo thật | Lệch |
|---|---|---|---|
| GPT — trung vị 60s | 1.300–1.600 | Medium 86.550 | thấp hơn **54–66×** |
| GPT — Q3 | 1.900–2.300 | Medium 86.550 | thấp hơn **~38–45×** |
| GPT — người chơi giỏi | 2.900–3.400 | Fast 111.592 | thấp hơn **~33–38×** |
| Gemini — lần đầu | 3.000–4.500 | (xem §1.2) | xem §1.2 |
| Gemini — chơi tốt | 5.000–6.500 | Medium 86.550 | thấp hơn **~13–17×** |
| Gemini — expert | 8.000–11.000 | Fast 111.592 | thấp hơn **~10–14×** |
| Gemini — trần lý thuyết | ~15.000–18.000 | trần thật ~136.000 | thấp hơn **~7,5×** |

**Nguyên nhân (tính lại từ hằng số trong `game.js`, không phải suy đoán):**

1. **Số lượng target mỗi ván.** Spawn interval 750→380ms trong 60s cho
   **~140 target/ván**. Cả hai AI đều mô hình hóa ván chơi như chỉ có
   ~20–30 hit — thấp hơn thực tế 5–7×.
2. **Streak compounding bị bỏ quên.** Trần mỗi hit = 100 × 1,5 (zone) × 1,3
   (speed) × 4,0 (streak) = **780 điểm**. Một người chơi tốt giữ streak ≥30
   (×4,0) trong ~80% ván. Trần lý thuyết thật = 140 × 780 + chain bonus
   (tối đa ~26.910) ≈ **136.000**, không phải 15.000–18.000 như Gemini tính.
   Cách tính của Gemini (140 × 100 × 1,3 ≈ 18.000) bỏ hẳn hệ số streak.
3. **Chain bonus +20%.** 23 chain/ván đóng góp thêm ~20% tổng điểm — cả hai
   AI đều không cộng khoản này vào kỳ vọng.
4. **Bot ≠ người.** Bot bấm 140/140, tránh decoy tuyệt đối. Người chơi thật
   sẽ miss (reset streak), bấm decoy, reaction chậm hơn — điểm người sẽ thấp
   hơn bot cùng "cấp" rất nhiều. Kỳ vọng của AI chỉ sai ở **đầu trên**
   (trần/expert), không sai hết.

### 1.2 Điểm nào của AI còn đúng — và dùng được

- **Gemini — lần đầu 3.000–4.500: ĐÚNG HƯỚNG cho NGƯỜI thật.**
  Người mới bấm ~22–26 hit (ước lượng của Gemini, hợp lý), hệ số trung bình
  ~1,2–1,5 (streak thấp, ít speed bonus) → 22 × 100 × ~1,35 ≈ **3.000**.
  Band lần đầu của Gemini trùng với phép tính này — giữ làm mốc cho test
  người thật (tiêu chí C4, §5).
- **GPT — trung vị 1.300–1.600: SAI NGAY CẢ VỚI NGƯỜI MỚI.**
  Con số này ngụ ý ~10–16 hit/ván ở hệ số ~1,0 — thấp hơn cả người chơi tệ
  (Slow bot chỉ bấm 38/140 vẫn được 16.363). Bỏ band này, không dùng làm mốc.
- **Hệ quả cho tuning:** vấn đề nằm ở **đầu trên của đường cong** (streak
  ×4,0 + chain bonus làm điểm nổ với người chơi giỏi), KHÔNG phải đầu dưới.
  Sửa đỉnh streak, đừng đụng vào điểm của người mới.

---

## 2. BẢNG ĐỐI CHIẾU — TỪNG HẰNG SỐ / QUYẾT ĐỊNH

"Hội tụ" = cả hai AI đồng ý (hoặc AI + build hiện tại đồng ý 2/3 nguồn).
"Mâu thuẫn" = hai AI nói khác nhau. "Đơn nguồn" = chỉ một AI nói.

| # | Hằng số / quyết định | Build hiện tại (Phase 1) | GPT vòng 1 | Gemini vòng 1 | Kết quả |
|---|---|---|---|---|---|
| 1 | Base points | 100 | Giữ 100 | Giữ 100 | **HỘI TỤ — giữ 100** |
| 2 | ZoneMult core / outer | 1,5 / 1,0 | 1,35 / 1,0 | Giữ 1,5 / 1,0 | Mâu thuẫn nhẹ — chờ đo (D021) |
| 3 | SpeedMult + ngưỡng | 1,3 nếu <350ms | 1,15 nếu <450ms | Giữ 1,3 / <350ms (riêng Overdrive <400ms) | Mâu thuẫn — chờ đo (D022) |
| 4 | Streak tiers 5 / 10 | 5/1,5 ; 10/2,0 | 4/1,15 ; 8/1,25 | Giữ 5/1,5 ; 10/2,0 | **HỘI TỤ — giữ 5/1,5 ; 10/2,0** (D001) |
| 5 | Streak tiers 20 / 30 | 20/3,0 ; 30/4,0 | 14/1,40 ; 20/1,60 (bỏ mốc 30) | 20/2,5 ; 30/3,0 | **HỘI TỤ HƯỚNG — làm phẳng đỉnh** (D002); giá trị chờ đo (D020) |
| 6 | Trần hệ số nhân | Không có trần (tối đa 7,8×, 11,7× với chain) | Trần TỔNG 1,6–2,0× (tối đa 160–200/hit) | Trần STREAK 3,0× (tối đa tổng 5,85×, 8,775× với chain) | **MÂU THUẪN — xem §3** (D002 + D026) |
| 7 | Chain bonus | 1,5× | 1,25× | Giữ 1,5× | **HỘI TỤ — giữ 1,5×** (D003) |
| 8 | Chain deadline | 3,2s | 4,5s | 3,5s | **HỘI TỤ HƯỚNG — nới dài hơn 3,2s**; giá trị chờ đo (D023) |
| 9 | Chain radius | 34px | 38px | 36px | **HỘI TỤ HƯỚNG — nới rộng hơn 34px**; giá trị chờ đo (D023) |
| 10 | Chain tần suất | Mỗi 3–4 spawn (~23 chain/ván) | Mỗi 8 target, tối đa 3 chuỗi/ván | Mỗi 4–5 target | **HỘI TỤ HƯỚNG — thưa hơn hiện tại**; giá trị chờ đo (D023) |
| 11 | Chain gate kích hoạt | Không có (chain từ đầu ván) | Không nêu gate; hướng dẫn số 1→2→3 ở lần đầu | Từ hit thứ 5, tắt sau 45s | Mâu thuẫn một phần — chờ đo (D023); nguyên tắc "không dồn chain vào người mới" hội tụ |
| 12 | Chain khoảng cách node tối đa | Không giới hạn riêng (cụm ±34px mỗi trục, test G3 assert ≤100px) | Không nêu | Tối đa 100px giữa các node | Đơn nguồn (Gemini) — chờ đo cùng D023 |
| 13 | Precision Core — tỉ lệ đầu | 50% | 36% từ giây 0 | ~41% (bullseye 18px / target 44px), −2px ở 20+ hit, tối thiểu 14px | **HỘI TỤ HƯỚNG — đầu ván nhỏ hơn 50%**; giá trị chờ đo (D024) |
| 14 | Precision Core — tỉ lệ cuối | 30% | 30% ở 20–50s | (không nêu tỉ lệ cuối riêng) | **HỘI TỤ — giữ 30%** (D004) |
| 15 | Decoy — bắt đầu | Giây 15 | Giây 30 | Giây 15 | **HỘI TỤ — giữ giây 15** (D008) |
| 16 | Decoy — phạt khi bấm trúng | −50 điểm + bẻ streak | Chỉ bẻ streak, không trừ điểm | −200 điểm phẳng, KHÔNG bẻ streak | **MÂU THUẪN 3 CHIỀU — chờ đo** (D025) |
| 17 | Decoy — số lượng cùng lúc | Không giới hạn (theo xác suất 0,15 / 0,25) | Tối đa 2 | Tối đa 1 | **HỘI TỤ HƯỚNG — giới hạn số decoy cùng lúc**; giá trị chờ đo (D025) |
| 18 | Phases | 0–15 / 15–45 / 45–60 | 0–8 / 8–50 / 50–60 | Giữ 45–60 Overdrive | **HỘI TỤ — giữ 0–15 / 15–45 / 45–60** (D005) |
| 19 | Overdrive — tăng tốc spawn | Ramp tuyến tính 750→380ms (cuối ván ~380ms) | Chỉ 10s cuối, tăng tốc 15% | Spawn 0,85s→0,7s, decoy 40% | **HỘI TỤ HƯỚNG — Overdrive nhanh hơn**; build hiện tại đã nhanh hơn cả hai đề xuất — giữ nguyên (D005) |
| 20 | Attract Mode | 20s idle | 10s idle | Giữ 20s | **HỘI TỤ — giữ 20s** (D006) |
| 21 | Reset | Cancel rAF, ~1 frame, ngân sách <1s | Giữ "<1s", KHÔNG nói "16ms" nếu chưa đo, thay bằng P95 đo được | ~16ms, test assert <50ms | **HỘI TỤ — claim "<1s", số cụ thể phải là P95 đo được** (D007 + D027) |
| 22 | Bot playtest | 3 cấp (150/400/800ms) × 1 seed, đo trong trình duyệt thật | 600 ván/cấu hình (200 novice / 200 intermediate / 200 skilled), 4 seed | 4 bot (100/300/450/600ms) × 10 seed × 60s = 40 run, log JSON, ngưỡng quyết định | **HỘI TỤ — gộp thành 1 giao thức (§6)** (D015) |
| 23 | Test người thật | Chưa có | 30 người lạ, không hướng dẫn: 24/30 hiểu trong 2s, ≥50% xong 1 chain, ≤20% chạm decoy | 10 người chơi thật liên tiếp quay video (bằng chứng đổi ý giám khảo) | **HỘI TỤ — test 30 người không hướng dẫn** (D014 + D028) |
| 24 | Thứ tự ưu tiên tiêu chí | (chưa xếp hạng) | Tech > Design > Idea > Presentation > Impact | Không xếp hạng; roleplay chấm Tech 9 / Design 7 / Impact 8 / Idea 8 / Presentation 7 | **HỘI TỤ — Tech trước** (D010) |
| 25 | Thứ tự cắt khi thiếu thời gian | (chưa có) | Cắt Chain trước, rồi Decoy; giữ scoring + Precision Core + daily seed + streak + scouting + leaderboard + Reset <1s | Không nêu thứ tự cắt | Đơn nguồn (GPT) nhưng nhất quán với xếp hạng rủi ro cả hai bên — chốt làm Plan B (D011) |
| 26 | Điểm khác biệt dẫn đầu | Daily seed + streak + scouting (flick distance) + đơn giản tuyệt đối | Daily seed + scouting là khác biệt chính (không phải "1 mode") | Daily seed là spine; insight "flick control, không chỉ click nhanh" | **HỘI TỤ — daily seed + scouting report** (D009) |
| 27 | Video demo | (chưa quay) | 2:55, 1 ván 60s liên tục không cắt, hiện seed/streak/flick/leaderboard/reset | 2:35, 8 shot, cùng nội dung + đoạn AI workflow | **HỘI TỤ — build thật, 1 ván 60s không cắt, <3 phút** (D013) |
| 28 | AI Workflow Story | AI_SHOWCASE.md + METHODOLOGY.md đã có (Phase 1); thiếu DECISION_LOG / TOOLCHAIN / FAILURE_LOG / EVIDENCE_INDEX / prompts/ / diffs/ | Chuỗi chứng cứ P001→response→diff→test→commit; checklist E01–E14; AI_SHOWCASE 800–1.100 từ / 9 mục | Thu thập TRONG lúc build (ai-log hàng ngày, corrections.md ≥3–5 case thật, screenshots 5–8, clip 10–15s ×3–4, verification receipts) | **HỘI TỤ — cấu trúc chuỗi chứng cứ + bộ docs** (D012); DECISION_LOG.md lập trong task này |
| 29 | Toolchain | WebStorm + Junie CLI/Air; KHÔNG Rider, KHÔNG Junie IDE plugin | Không chuyển Rider; đóng băng toolchain 48–72h trước hạn | Vì sao WebStorm (không Rider), vì sao Junie CLI/Air (không plugin IDE retiring 3/12/2026) | **HỘI TỤ — WebStorm + Junie CLI/Air** (D018) |
| 30 | Determinism | Test G6 + bot verify (sequence giống hệt 3 lần) | Cùng 1 seed, 3 build/3 ngày phải giống hệt nhau | Test mulberry32(utcDateSeed) giống nhau ở 2 browser context | **HỘI TỤ — determinism phải được TEST, không chỉ claim** (D016) |
| 31 | Diễn đạt phạm vi | Leaderboard local, streak theo máy | "Top 10 tại bàn", "ngày đổi 07:00 VN", "chuỗi của máy/kiosk, không phải từng người" | Booth Operator Mode, throughput ~50 người/giờ/trạm, zero Wi-Fi / zero nhân viên | **HỘI TỤ — chỉ claim phạm vi local** (D017) |
| 32 | Claim điểm số trong repo/video | (chưa có claim) | Không đưa số chưa đo; ngưỡng quyết định bằng bot | Không trình bày giả thuyết Gemini như kết quả đo | **HỘI TỤ — chỉ dùng phân phối ĐO ĐƯỢC** (D019) |

---

## 3. XUNG ĐỘT TRUNG TÂM — TRẦN HỆ SỐ NHÂN

### 3.1 Hai đề xuất không cùng một đại lượng

- **GPT:** trần **TỔNG** HitScore = **1,6–2,0×** (điểm tối đa/viên 160–200).
  Với tiers của chính GPT (Zone 1,35 × Speed 1,15): trần 2,0× bị chạm từ
  streak 14 (1,35 × 1,15 × 1,40 = 2,17× > 2,0); trần 1,6× bị chạm từ
  streak ~8 (1,35 × 1,15 × 1,25 = 1,94× > 1,6).
- **Gemini:** trần **STREAK** = **3,0×** (20/2,5 ; 30/3,0). Trần tổng lúc đó
  vẫn là 1,5 × 1,3 × 3,0 = **5,85×** (585 điểm/hit; 8,775× với chain bonus).

### 3.2 Vì sao KHÔNG áp trần tổng 1,6–2,0× của GPT

1. **Mâu thuẫn nội bộ trong chính đề xuất của GPT:** trần 2,0× làm tiers
   streak 14 và 20 của GPT trở thành code chết — người chơi đạt streak 14
   vẫn chỉ nhận 2,0×, HUD hiện "×1,40" nhưng trả 2,0× là nói dối người chơi.
   Với trần 1,6×, tiers từ streak 8 trở đi đều chết.
2. **Giết tiến trình streak (tiêu chí C3, §5):** tỉ lệ hệ số trung bình
   hit 31–140 / hit 1–10 dưới trần 2,0× chỉ ≈ **1,14×** (2,0 / 1,76) —
   dưới ngưỡng tối thiểu 1,5×. Streak mất ý nghĩa sau ~10 hit, đúng lúc
   người chơi bắt đầu "vào guồng". Cả hai AI đều ca ngợi depth nằm ở
   mastery của 1 đường đua — trần này phá chính depth đó.
3. **Không sửa được vấn đề nó muốn sửa:** tỉ số Fast/Medium đo được là
   1,29×. Dưới trần 2,0×, Fast ≈ 33.000 và Medium ≈ 30.000 → tỉ số còn
   **~1,1×** (tệ hơn). Nén đỉnh không tách được Fast khỏi Medium, vì cả hai
   bot đều bấm ~140/140 — khác biệt duy nhất là speed bonus, và trần tổng
   nén luôn cả speed bonus.

### 3.3 Vì sao lấy hướng của Gemini làm giả thuyết làm việc

- Trần streak 3,0× giữ mọi tier đều có ý nghĩa (1,5 → 2,0 → 2,5 → 3,0),
  tỉ lệ C3 ≈ **2,22×** (5,27 / 2,37) — PASS ngưỡng 1,5×.
- Ước tính tác động (tính từ số đo Fast, chưa đo lại — **CHƯA KIỂM CHỨNG**):
  Fast 111.592 → ~87.000 (−22%); Medium 86.550 → ~68.000; Slow 16.363
  không đổi (không bao giờ đạt streak 20). Tỉ số Fast/Slow ~5,3×, vẫn
  trong band C1 (3–10×).
- **Nhưng:** làm phẳng đỉnh chỉ giảm thang điểm ~22%, không đổi bậc độ lớn
  (vẫn 5 chữ số) và không đổi tỉ số Fast/Medium. Nếu mục tiêu là "điểm số
  trông gọn gàng", trần streak 3,0× là chưa đủ — cần quyết định rõ: thang
  điểm 5 chữ số có phải là vấn đề thật không, hay chỉ là cảm giác của AI?
  Leaderboard arcade 6 chữ số là bình thường; cái cần tránh là **người
  chơi cảm thấy điểm vô nghĩa**, và điều đó đo bằng C2/C3/C4, không phải
  bằng số chữ số.

### 3.4 Quyết định (D002 + D026)

- **CHỐT hướng:** làm phẳng đỉnh streak; giá trị làm việc cho vòng đo A/B:
  **20/2,5 ; 30/3,0** (Gemini).
- **KHÔNG áp trần tổng 1,6–2,0×** của GPT (lý do §3.2). Quan ngại của GPT
  ("điểm nổ") được giữ lại dưới dạng **tiêu chí chấp nhận C2** (§5):
  top-10% ≤ 2,5× median — nếu config Gemini-flatten FAIL C2, trần tổng
  2,0× của GPT được đưa trở lại làm **Plan B** (D026).
- **Cả hai giá trị trần đều CHƯA KIỂM CHỨNG** cho tới khi chạy giao thức §6.

---

## 4. QUYẾT ĐỊNH ĐÃ CHỐT (D001–D019)

Chi tiết đầy đủ (giá trị AI đề xuất vs giá trị chốt, ngày, nguồn) xem
`docs/DECISION_LOG.md`. Tóm tắt:

| ID | Quyết định | Căn cứ hội tụ |
|---|---|---|
| D001 | Giữ streak 5/1,5 ; 10/2,0 | Build + GPT + Gemini (3 nguồn) |
| D002 | Làm phẳng đỉnh streak, giá trị A/B 20/2,5 ; 30/3,0; không áp trần tổng 1,6–2,0× | Hướng hội tụ; xem §3 |
| D003 | Giữ chain bonus 1,5×; xem lại nếu chain bonus >25% tổng điểm (đo được 20%) | Build + Gemini |
| D004 | Giữ tỉ lệ cuối Precision Core 30%; tỉ lệ đầu giảm từ 50% về 36–41% (giá trị chờ đo D024) | GPT + build (cuối); hướng hội tụ (đầu) |
| D005 | Giữ phases 0–15 / 15–45 / 45–60; giữ ramp spawn tuyến tính (đã nhanh hơn đề xuất cả hai AI) | Build + Gemini |
| D006 | Giữ Attract Mode 20s idle | Build + Gemini |
| D007 | Claim reset "<1s"; số cụ thể phải là P95 đo được | GPT + Gemini |
| D008 | Giữ decoy từ giây 15 | Build + Gemini |
| D009 | Điểm khác biệt dẫn đầu: daily seed + scouting report (flick distance); pitch line Gemini, slogan README bản nháp GPT | GPT + Gemini |
| D010 | Thứ tự ưu tiên: Tech > Design > Idea > Presentation > Impact | GPT (nêu rõ) + Gemini (roleplay nhất quán) |
| D011 | Thứ tự cắt khi thiếu thời gian: Chain → Decoy; giữ scoring + Precision Core + daily seed + streak + scouting + leaderboard + Reset <1s | GPT + xếp hạng rủi ro cả hai bên |
| D012 | AI Workflow: chuỗi chứng cứ 5 bước + bộ docs + đoạn video 35s + đóng băng toolchain 48–72h trước hạn | GPT + Gemini |
| D013 | Video: build thật, 1 ván 60s liên tục không cắt, hiện seed/streak/flick/leaderboard/reset, <3 phút (2:35–2:55) | GPT + Gemini |
| D014 | Test 30 người thật không hướng dẫn, ngưỡng hợp nhất (xem D028) | GPT + Gemini (phương pháp) |
| D015 | Giao thức bot hợp nhất: 4 cấp × 10 seed, log JSON, ngưỡng C1–C4 (§6) | GPT + Gemini |
| D016 | Determinism phải được TEST (cùng seed → cùng sequence qua build/ngày/context) — đã có G6 + bot verify | GPT + Gemini |
| D017 | Chỉ claim phạm vi local ("top 10 tại bàn", cùng máy, đổi ngày 07:00 VN) | GPT + Gemini |
| D018 | Không chuyển Rider; WebStorm + Junie CLI/Air; không dùng Junie IDE plugin (retiring 3/12/2026) | GPT + Gemini |
| D019 | Mọi claim điểm số trong repo/video phải dùng phân phối ĐO ĐƯỢC, không dùng số AI đoán | GPT + Gemini (cả hai đều đoán sai — §1) |

---

## 5. QUYẾT ĐỊNH CHỜ ĐO (D020–D029) + NGƯỠNG QUYẾT ĐỊNH

### Tiêu chí chấp nhận (áp cho mọi config ứng viên)

| Tiêu chí | Định nghĩa | Ngưỡng | Cơ sở |
|---|---|---|---|
| **C1** — tách kỹ năng | Fast median / Slow median (40-run sweep) | Trong **[3×, 10×]** | Đo hiện tại 6,82× (PASS). Dưới 3× = game không thưởng kỹ năng; trên 10× = người mới tuyệt vọng. |
| **C2** — nén đầu trên | Top-10% score / median (40-run sweep) | **≤ 2,5×** | Luật Gemini (Chat 1). Vượt → giảm StreakMult (hoặc kích hoạt Plan B D026). |
| **C3** — streak còn ý nghĩa | Hệ số trung bình hit 31–140 / hit 1–10 | **≥ 1,5×** | Suy ra từ §3.2: trần tổng 2,0× của GPT cho 1,14× → FAIL; Gemini-flatten cho 2,22× → PASS. |
| **C4** — band người mới | Điểm người chơi mới (22–26 hit) trong test 30 người | **2.000–5.000** | Band giao nhau của hai AI (Gemini 3.000–4.500 + phép tính §1.2); GPT 1.300–1.600 đã loại. Đo bằng test người, không phải bot. |

### Danh sách chờ đo

| ID | Quyết định | Ứng viên đo | Ngưỡng chọn |
|---|---|---|---|
| D020 | Streak tiers 20 / 30 | 20/1,6 vs 20/2,0 vs 20/2,5; 30-tier: bỏ vs 2,0 vs 3,0 | Config nào PASS cả C1 + C2 + C3 thì chốt; nếu nhiều config pass, chọn config có C2 thấp nhất (đầu trên gọn nhất) |
| D021 | ZoneMult core | 1,5 vs 1,35 | Đo tỉ lệ core-hit ở bot Casual (450ms): trong band 30–60% thì giữ 1,5; dưới 30% → core quá khó, hạ hệ số không giải quyết được — xem lại kích thước core (D024) thay vì đổi ZoneMult |
| D022 | SpeedMult + ngưỡng | 1,3/<350ms vs 1,15/<450ms | Đo tỉ lệ hit được speed bonus ở bot Casual: nếu <20% hit được bonus ở ngưỡng 350ms → ngưỡng quá gắt với người thật, chuyển 450ms; nếu >60% → ngưỡng quá dễ, giữ 350ms |
| D023 | Chain: deadline / radius / tần suất / gate | Deadline 3,5s vs 4,5s; radius 36 vs 38px; tần suất 4–5 vs 8; gate từ hit #5 + tắt sau 45s vs không gate | Bot chain-tap-delay (300–500ms giữa các cú bấm chain, mô phỏng thời gian di chuyển tay người): tỉ lệ hoàn thành chain của bot Casual trong **40–55%** (mốc GPT) thì chốt; <30% → nới deadline +0,5s / +2px (luật Gemini); >70% → siết −0,5s / −2px |
| D024 | Precision Core tỉ lệ đầu | 0,36 vs 0,41 vs 0,50 | Tỉ lệ core-hit ở bot Casual trong **30–60%**; <30% → core quá nhỏ, tăng tỉ lệ đầu; >60% → core quá rộng, giảm tỉ lệ đầu. Tỉ lệ cuối giữ 30% (D004) |
| D025 | Decoy: phạt + giới hạn cùng lúc | Phạt: −50+bẻ streak vs chỉ bẻ streak vs −200 không bẻ; cùng lúc: tối đa 1 vs 2 | Bot careless (5% và 10% tỉ lệ bấm decoy): config nào làm bot careless mất **5–15%** điểm so với bot tránh decoy tuyệt đối thì chốt (đủ để phạt có ý nghĩa, không đủ để cảm giác bị lừa). Cộng thêm test người D028: >20% người mới bấm ≥1 decoy VÀ kêu khó chịu → chọn phương án khoan dung nhất (chỉ bẻ streak) |
| D026 | Trần tổng (Plan B) | Trần tổng 2,0× của GPT, chỉ kích hoạt nếu config Gemini-flatten FAIL C2 | Chỉ đo nếu C2 fail; nếu kích hoạt thì phải sửa lại tiers streak cho khỏi chết tier (trần 2,0× + tiers GPT hiện tại là mâu thuẫn nội bộ — §3.2) |
| D027 | Reset P95 | Đo 20 lần reset liên tiếp trong headless Chrome (visible window) | P95 <50ms → claim được "<50ms (P95 đo được)"; nếu không → giữ "<1s". Không bao giờ claim "16ms" nếu chưa đo |
| D028 | Test 30 người thật | 30 người lạ, không hướng dẫn, chơi 1 ván daily seed | **24/30 hiểu trong 2s; ≥60% xong ≥1 chain; ≤30% chạm decoy; ≥90% biết game kết thúc trong 3s** (ngưỡng hợp nhất GPT + Gemini). Fail ngưỡng nào → sửa đúng cơ chế đó (chain → D023; decoy → D025; hiểu luật → màn attract + hướng dẫn số 1→2→3) |
| D029 | Nén Fast/Medium (quan sát của người tổng hợp, KHÔNG phải đề xuất của AI nào) | Tỉ số Fast/Medium đo được 1,29× — cả hai AI đều không đề cập. Trần tổng không sửa được tỉ số này (§3.2.3) | Nếu tỉ số <1,2× ở mọi config ứng viên → xem xét tăng SpeedMult (vd 1,5×) hoặc thêm bậc reaction <200ms — **chỉ test, không chốt**; cần vòng hỏi AI tiếp theo trước khi đưa vào build |

---

## 6. PLAN ĐO PHASE 2 (7–13/12)

### 6.1 Giao thức bot hợp nhất (gate chuẩn)

- **4 cấp bot** (gộp GPT + Gemini): Perfect 100ms / Skilled 300ms /
  Casual 450ms / Novice 600ms. (GPT: novice/intermediate/skilled;
  Gemini: 600/450/300/100 — cùng một thang.)
- **10 seed:** 7 ngày liên tiếp + 3 dự trữ (gộp GPT 4 seed + Gemini 10 seed).
- **40 run / config** (4 cấp × 10 seed × 60s, real-time trong headless
  Chrome, window VISIBLE — theo bài học BAI-HOC.md: tab ẩn bị Chrome
  throttle timer). ~40 phút/config nếu chạy tuần tự; chạy song song nhiều
  instance Chrome (port khác nhau) để rút wall time.
- **Log JSON mỗi run:** seed, cấp bot, hit/miss, reaction từng hit,
  flick px, chain (attempt/completed/time), decoy (seen/hit), score,
  max streak, tỉ lệ core-hit.
- **Lưu ý khả thi:** đề xuất 600 ván/cấu hình của GPT = **10 giờ/config**
  nếu chạy real-time — KHÔNG khả thi làm gate. 40-run là gate chuẩn;
  600-ván chỉ làm sweep qua đêm / song song ở Phase 3 nếu còn thời gian.

### 6.2 Config ứng viên (đo theo thứ tự)

| Config | Thay đổi so với build hiện tại (O) | Đo cái gì |
|---|---|---|
| **O — baseline** | Không đổi (đã đo 1 seed: Fast 111.592 / Medium 86.550 / Slow 16.363) | Chạy đủ 10 seed để có median + top-10% (C2 cần phân phối, 1 seed chưa đủ) |
| **A — Gemini-flatten** | Streak 20/2,5 ; 30/3,0 (chỉ đổi 2 tier) | D020 + C1/C2/C3 |
| **B — GPT-cap** | Tiers GPT (4/1,15 ; 8/1,25 ; 14/1,40 ; 20/1,60) + Zone 1,35 + Speed 1,15/<450ms + trần tổng 2,0× + chain 1,25×/4,5s/38px/mỗi 8 | D020/D021/D022/D023/D026 + C1/C2/C3 (kỳ vọng: FAIL C3 — đo để xác nhận §3.2, không phải để chốt) |
| **C — chain variants** | Trên nền A: deadline 3,5s vs 4,5s; radius 36 vs 38px; tần suất 4–5 vs 8; gate hit #5 + tắt sau 45s | D023 (cần bot chain-tap-delay — xem §6.3) |
| **D — decoy variants** | Trên nền A: 3 mô hình phạt × cap cùng lúc 1 vs 2 | D025 (cần bot careless — xem §6.3) |

### 6.3 Mở rộng bot-playtest (việc code Phase 2, chưa làm trong task này)

- **Mode chain-tap-delay:** bot chờ 300–500ms giữa các cú bấm chain
  (mô phỏng thời gian di chuyển tay người) thay vì bấm ngay theo DOM order.
- **Mode careless-decoy:** bot bấm decoy với xác suất 5% và 10% (mô phỏng
  người mới bấm nhầm) thay vì tránh tuyệt đối.
- **Mode reaction-jitter (tùy chọn):** reaction ~N(450, 100)ms thay vì delay
  cố định, để đo tỉ lệ hit được speed bonus ở ngưỡng 350 vs 450ms (D022).
- Các mode mới chỉ dùng cho ĐO — không đổi gameplay.

### 6.4 Test người + đo Reset + docs

- **Test 30 người** (D028): chạy sau khi config A/B đã đo xong, dùng config
  dẫn đầu; ngưỡng §5.
- **Reset P95** (D027): 20 lần reset liên tiếp, headless Chrome, visible window.
- **Docs còn thiếu cho AI Workflow Story:** `docs/TOOLCHAIN.md`,
  `docs/FAILURE_LOG.md`, `docs/EVIDENCE_INDEX.md`, `prompts/`, `diffs/`
  (DECISION_LOG.md lập trong task này; ai-log hàng ngày + corrections.md
  ≥3–5 case thật theo checklist Gemini Chat 3).
- **Sau mỗi thay đổi tuning:** `npm test` + headless Chrome kiểm lại
  (quy tắc BAI-HOC.md); test G1/G3/G4 sẽ cần cập nhật số assert theo
  hằng số mới — cập nhật test CÙNG lúc với code, không để test cũ khóa
  hằng số mới.

---

## 7. NHỮNG GÌ KHÔNG ĐỔI / KHÔNG LÀM TRONG TASK NÀY

- Không sửa `game.js`, không sửa test, không đổi hằng số nào trong build.
- Không copy tính năng Frenzy (golden target, "FRENZY", Track mode, 4 modes).
- Không đưa số AI đoán vào repo/video — mọi claim điểm số chờ số đo §6.
- Không kết luận gì về điều kiện tuổi 18+ từ cảnh báo của GPT Chat 3 —
  cần đối chiếu Rules chính thức trước khi nộp (PLAN.md §1 đã ghi Việt Nam
  được thi theo §3; cảnh báo tuổi là điểm cần xác minh riêng).
- PLAN.md: chỉ cập nhật mục Phase 2 (lịch + "Còn thiếu cho Phase 2") theo
  file này; các phần khác giữ nguyên.
