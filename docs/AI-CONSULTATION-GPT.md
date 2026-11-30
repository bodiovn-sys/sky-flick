# AI CONSULTATION — GPT (ChatGPT)

Tư vấn vòng hỏi ChatGPT cho game Sky Flick (Cloud9 x JetBrains hackathon, Category 3).
Quy tắc đọc (theo `BAI-HOC.md`): chỉ điểm HỘI TỤ của cả GPT lẫn Gemini mới là lõi
đáng tin; đề xuất một phía phải kiểm chứng bằng thực tế (bot playtest / test thật)
trước khi đưa vào repo, video hay bài nộp. Mọi hằng số chưa đo đều ghi rõ
**CHƯA KIỂM CHỨNG** — không trình bày giả thuyết như kết quả đo.

---

## Vòng 1 — 30/11/2026

- **Model:** GPT-6.2, reasoning High (đã kiểm trước mỗi chat — cao nhất trong danh sách).
- **Phiên:** một phiên duy nhất, 3 chat mới liên tiếp, tài khoản hiển thị "Le"
  (bodiovn). Không đăng nhập lại, không số xác minh, không gõ mật khẩu.
- **Chat mới riêng:** không dùng chat cũ "Tạo app hoàn chỉnh" hay bất kỳ chat Muse Office nào.
- **Từ chối:** không có câu hỏi nào bị từ chối (kể cả một phần), không cần diễn đạt lại.
- **Thời gian chạy:** 08:42–08:56 giờ VN (13 phút).

### Chat 1 — Tuning cơ chế

Link: https://chatgpt.com/c/6b0cd4b3-5d98-83ec-8d01-40064d690be9
(Tiêu đề: "Tuning mechanics defensively")

Mọi con số dưới đây là **đề xuất chưa kiểm chứng** của GPT, không phải kết quả đo.
Đối chiếu với hằng số gốc của Gemini (vòng 7/8/9 — cũng CHƯA KIỂM CHỨNG):

- **Trần tổng hệ số nhân:** công thức gốc Gemini 1.5 × 1.3 × 4.0 = 7.8× (11.7× nếu
  cộng Slipstream) sẽ làm điểm nổ. Đề xuất trần **1.6–2.0× cho toàn bộ HitScore**
  (điểm tối đa/viên 160–200).
- **ZoneMult** 1.5 → **1.35**; **SpeedMult** 1.3 → **1.15**, ngưỡng <350ms → **<450ms**
  (350ms quá khắt khe với người chơi chuột thường).
- **StreakMult** rút gọn: 4 streak / 1.15, 8 / 1.25, 14 / 1.40, 20 / 1.60
  (bỏ mốc 30 và mức 4.0×).
- **Slipstream Chain:** deadline 3.2s → **4.5s**, radius 34px → **38px**,
  bonus 1.5× → **1.25×**, tần suất mỗi 3–4 target → **mỗi 8 target** (tối đa 3 chuỗi/ván).
  Lần đầu chuỗi phải có hướng dẫn bằng số 1→2→3, nếu không người chơi sẽ không hiểu.
- **Precision Core:** 36% bullseye từ giây 0, thu về 30% ở 20–50s
  (thay vì thu liên tục vô hạn).
- **Storm Decoy:** bắt đầu từ giây **30** (không phải 15), tối đa 2 decoy,
  tap trúng chỉ **bẻ streak, không trừ điểm**.
- **Độ khó:** 0–8s onboarding, 8–50s leo thang, 50–60s Overdrive (chỉ 10s cuối,
  tăng tốc 15%, tăng tần suất target). **Attract Mode** 20s → **10s idle**.
- **Kỳ vọng người chơi booth lần đầu (mục tiêu, chưa đo):** 40–55% bot novice hoàn
  thành chuỗi 1→2→3; 25–40% người chơi thật hoàn thành ít nhất 1 chuỗi; 5–8% số lần
  gặp decoy bị tap trúng ở người mới; 10–20% người mới tap trúng decoy ít nhất 1 lần.
  Điểm 60 giây kỳ vọng: trung vị 1.300–1.600, Q3 1.900–2.300, người chơi giỏi 2.900–3.400.
- **Bot playtest đề xuất:** 600 ván/mỗi cấu hình (200 novice / 200 intermediate /
  200 skilled), 4 hạt giống (3 ngày liên tiếp + 1 hạt dự trữ), đo hit-rate, chuỗi,
  độ lệch reaction, phân phối điểm. Ngưỡng quyết định ví dụ: nếu <40% bot novice hoàn
  thành 2/3 số target trong chuỗi thì tăng deadline 4.5s → 5.0s; nếu bot intermediate
  chỉ đạt 60–65% trung vị bot chuyên nghiệp thì độ khó leo quá nhanh.
- **Top 3 rủi ro:** (1) quá phức tạp trong 2 giây — chỉ dạy "flick 1 mục tiêu" lúc
  đầu, chuỗi chỉ là phần thưởng; (2) scoring bẻ gãy kỳ vọng của người chơi thông thường;
  (3) chuỗi không được dạy trước làm người chơi hoang mang.
- **Kiểm tra hiểu trong 2 giây:** thử với 30 người lạ — mục tiêu 24/30 hiểu trong
  2 giây, ít nhất 50% hoàn thành 1 chuỗi, ≤20% người mới chạm decoy.
- **Reset:** không được nói "reset 16ms" nếu chưa đo; giữ "<1s" và thay bằng P95 đo được.

### Chat 2 — Tối ưu tiêu chí chấm

Link: https://chatgpt.com/c/6b0cd5aa-786c-83ec-a59c-43a8aa014fa2
(Tiêu đề: "Evaluate Judging Criteria")

5 tiêu chí chấm đều trọng số bằng nhau:

- **Technological Implementation:** bằng chứng mạnh nhất là kiểm thử khả thi — cùng
  1 hạt giống, 3 build/3 ngày khác nhau phải giống hệt nhau (test
  `packages/core/src/seed.spec.ts` — lưu ý: repo hiện tại dùng `tests/game.test.cjs`,
  tên file trong đề xuất là ví dụ). Bằng chứng tối thiểu: daily seed xác định được qua
  test + BroadcastChannel + Reset được đo. Yếu tố trừ điểm: điểm số chỉ "đoán", reset
  chưa đo, leaderboard dùng cùng 1 máy mà không mô tả đúng.
- **Design:** giữ giao diện tối thiểu — mục tiêu nhận diện được trong 500ms, độ tương
  phản WCAG AA, HUD chỉ đếm ngược 60s, điểm và chuỗi; phải thử với 30 người dùng thực
  tế không hướng dẫn: ≥60% hoàn thành 1 chuỗi, ≤30% chạm decoy, ≥90% biết game kết
  thúc trong 3s; tránh hiệu ứng gây phân tâm.
- **Potential Impact:** mô tả rõ phạm vi địa phương — "top 10 tại bàn" (cùng máy),
  "ngày được đổi 07:00 giờ VN" (UTC 00:00), "chuỗi là chuỗi của máy/kiosk, không phải
  của từng người". Tránh khẳng định "lặp lại mỗi ngày" nếu không có cách phân biệt
  người chơi. Bằng chứng tối thiểu: repo có kiểm thử seed + demo chạy trên kiosk.
- **Quality of the Idea:** khẳng định "daily seed" + "scouting report với flick
  distance" là khác biệt chính (dạng nội dung mới), không phải "1 mode" — vì "1 mode"
  dễ bị xem là thiếu tính năng. Câu chuyện: daily seed tạo nội dung mỗi ngày không
  cần backend; scouting report cho người chơi thước đo tiến bộ. Nên có 1 bài trong
  repo `packages/core/IMPLEMENTATION.md` giải thích chi tiết.
- **Presentation:** video ≤3 phút, quay từ build thực, quay liên tục 60 giây, hiển thị
  rõ daily seed, streak, flick distance, leaderboard cập nhật, Reset; tránh video dùng
  mockup hoặc quay lại quá trình phát triển.
- **Ưu tiên triển khai:** Technological Implementation > Design > Quality of the Idea
  > Presentation > Potential Impact. Nếu thiếu thời gian, cắt Slipstream Chain trước,
  rồi Storm Decoy, giữ lại: scoring được kiểm chứng + Precision Core + daily seed +
  streak + scouting report + leaderboard local + Reset <1s.
- **Khẩu hiệu README (bản nháp từ ChatGPT):** "Sky Flick is a 60-second aim trainer
  for physical booths. One mode, no tutorial, and a daily deterministic challenge with
  a personal scouting report."

### Chat 3 — AI Workflow Story + trình bày (bonus $1.000)

Link: https://chatgpt.com/c/6b0cd6ba-6294-83ec-9a3c-0ae29456913d
(Tiêu đề: "AI Workflow Presentation Strategy")

- **Nguyên tắc cốt lõi:** không kể "đã dùng AI nhiều thế nào", mà làm hồ sơ kiểm chứng
  được: Human problem → Actual AI interaction (prompt, tool, model) → Code change
  (diff/commit) → Verification (test/ghi hình) → Human judgment (chấp nhận/sửa/từ chối).
  Bằng chứng mạnh nhất là chuỗi truy vết được P001 → response → P001.diff → kết quả
  test → commit.
- **Checklist bằng chứng Phase 1 (E01–E14):** yêu cầu/kết cấu trước khi code
  (TOOLCHAIN.md, DECISION_LOG.md); WebStorm (ảnh chụp màn hình project, version, Air
  plugin); Junie CLI (version, terminal thật, prompt thật, Ctrl+R xem lịch sử, /usage
  nếu có); prompt/response/diff cho từng task (prompts/Pxxx.md, diffs/Pxxx.diff);
  FAILURE_LOG.md cho prompt thất bại và cách sửa; DECISION_LOG.md cho giá trị AI đề
  xuất vs giá trị đã test (ví dụ D001 Slipstream 3.2s: giả thuyết Gemini, chưa test,
  chờ bot playtest); test/bot-playtest (code, config, seed, số ván thực chạy, CSV/JSON
  thô, script tóm tắt, giới hạn đã biết — không trình bày điểm bot như điểm người thật);
  commit hash thật; 3 ghi hình booth không cắt (1 ván đầy đủ, leaderboard 2 cửa sổ,
  booth mode + Reset); clip 15–45s cho mỗi task AI (prompt → agent làm → review diff →
  sửa → test).
- **Cấu trúc repo đề xuất:** docs/METHODOLOGY.md, docs/AI_SHOWCASE.md,
  docs/DECISION_LOG.md, docs/TOOLCHAIN.md, docs/FAILURE_LOG.md, docs/EVIDENCE_INDEX.md,
  prompts/, diffs/, screenshots/, recordings/verification/; giữ .idea/.junie/.air làm
  bằng chứng nhưng kiểm tra kỹ trước khi commit (không lộ secret).
- **Cấu trúc AI_SHOWCASE.md:** 800–1.100 từ, 9 mục (tóm tắt 60–80 từ; thách thức
  80–100; toolchain thật 100–120; Case Study 1 task kỹ thuật 150–180 — nên chọn daily
  seed hoặc leaderboard; Case Study 2 lỗi AI thật + sửa 120–150; Case Study 3 AI đề
  xuất vs quyết định đã đo 150–180; kiểm soát của con người 80–100; bài học/giới hạn
  60–80; bằng chứng/tái lập 30–50). METHODOLOGY.md 250–400 từ (vấn đề/khán giả, cách
  thiết kế, core implementation, vận hành booth, verification đã chạy vs đang chờ, giới
  hạn đã biết). Tooling explanation 100–180 từ, tách riêng Gemini (chỉ là gợi ý ý
  tưởng/tuning) khỏi Junie CLI/Air/WebStorm.
- **KHÔNG đưa:** toàn bộ transcript chat, prompt chưa từng gửi, response viết lại cho
  "đẹp hơn", claim chưa kiểm chứng, "AI tăng năng suất 80%" không đo, so sánh "tốt hơn
  Frenzy" không có bằng chứng đối chứng, API key/.env/token/cookie trong ảnh chụp.
- **Video demo 2:55 (16:9, voiceover tiếng Anh, caption tiếng Anh):** 0:00–0:08 mở đầu
  (1 mode, no tutorial); 0:08–1:08 một ván 60 giây liên tục, không tua nhanh, không cắt
  countdown, hiển thị seed ngày + streak trong HUD; 1:08–1:23 scouting report với flick
  distance (số thật); 1:23–1:40 leaderboard local 2 cửa sổ, có thể ngắt Wi-Fi sau khi
  đã tải xong để chứng minh không cần mạng (chỉ chứng minh đồng bộ cùng origin/profile,
  không phải nhiều máy); 1:40–1:52 Booth Mode; 1:52–2:02 Reset <1s (đo bằng frame);
  2:02–2:37 bằng chứng AI workflow (Junie CLI thật 10s, correction thật 10s, WebStorm
  diff 7s, verification 8s); 2:37–2:55 kết thúc (repo public, README, license,
  methodology, AI Showcase, demo link). 5 quy tắc: dùng build thật, không mockup; giữ
  nguyên 60 giây; không bịa số UI; không dựng lại phiên Junie giả; kết ngắn.
- **12 rủi ro mất uy tín:** claim AI làm tất cả; chỉ khoe prompt thành công; prompt
  không nối được với code; chỉ có ảnh terminal; nhắc Air mà không dùng; claim có test
  nhưng không có output; trình bày giả thuyết Gemini như kết quả đo; tài liệu dài,
  AI-generated, đệm; không có quyết định của con người; không rõ version; bằng chứng bị
  chỉnh sửa/tái dựng; video claim nhiều hơn build làm được.
- **Nếu Junie CLI/Air/model đổi:** đóng băng toolchain 48–72h trước hạn nộp 02:00
  13/1/2027 giờ VN; giữ config đang chạy, ghi version/model cũ–mới + ngày đổi + task
  từng cái làm; nếu cả hai đều hỏng thì giữ bằng chứng cũ và làm thủ công, hoàn thiện
  game trước, không phụ thuộc dịch vụ đã mất. Không dùng Junie IDE plugin cũ (đang
  retiring); không cần chuyển sang Rider chỉ vì Category 3 gợi ý Rider.
- **Cảnh báo cần xác minh (ChatGPT tự tra luật chính thức, CHƯA được kiểm chứng độc
  lập):** bonus yêu cầu case study/video ngắn + URL trực tiếp, chỉ tính công cụ
  JetBrains IDEs / Junie / Air — gợi ý Gemini đơn thuần không đủ cho bonus; và
  "individual entrants must be at least the age of majority where they reside" — ở
  Việt Nam tuổi thành niên là từ 18 tuổi (Bộ luật Dân sự Điều 20). Cần đối chiếu với
  Rules chính thức của hackathon trước khi nộp; không kết luận gì về tư cách dự thi
  từ cảnh báo này.

### Chưa kiểm chứng / cần làm tiếp

- Mọi hằng số của Gemini (ZoneMult, SpeedMult, StreakMult, chain 3.2s/34px/1.5×,
  decoy từ giây 15, Overdrive 45–60s, Reset ~16ms) vẫn là giả thuyết; các giá trị
  "đã tune" và phân bố điểm ở Chat 1–2 cũng là đề xuất/mục tiêu, chưa có kết quả bot
  playtest hay người dùng thật nào. Cần chạy bot playtest 600 ván/cấu hình và test
  30 người dùng thực tế trước khi đưa bất kỳ con số nào vào repo/video.
- Các cảnh báo về UTC đổi ngày lúc 07:00 giờ VN, streak/leaderboard chỉ trong phạm vi
  cùng máy/profile, và điều kiện tuổi 18+ cần đối chiếu với Rules chính thức của
  hackathon trước khi nộp.
