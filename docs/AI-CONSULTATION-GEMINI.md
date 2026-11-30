# AI CONSULTATION — Gemini (Gemini Neon)

Tư vấn vòng hỏi Gemini cho game Sky Flick (Cloud9 x JetBrains hackathon, Category 3).
Quy tắc đọc (theo `BAI-HOC.md`): chỉ điểm HỘI TỤ của cả GPT lẫn Gemini mới là lõi
đáng tin; đề xuất một phía phải kiểm chứng bằng thực tế (bot playtest / test thật)
trước khi đưa vào repo, video hay bài nộp. Mọi hằng số chưa đo đều ghi rõ
**CHƯA KIỂM CHỨNG** — không trình bày giả thuyết như kết quả đo.

---

## Vòng 1 — 30/11/2026

- **Model:** Gemini Neon — giao diện hiển thị "4 Neon" / "Phân tích sâu hơn 4 Neon",
  đã chọn đúng (model mạnh nhất trong gói Pro).
- **Đăng nhập:** vòng hỏi dừng ở đăng nhập 2FA (số khớp 8 cho bodiovn@gmail.com, báo
  08:45); user bấm xác minh xong, phiên sống tiếp; user lệnh "login lại" lúc 10:13,
  kiểm tra lúc 10:14 thấy vẫn đang đăng nhập (Le Hoang, Pro, model Neon, Chat 3 đang
  tạo đáp án) nên không đăng nhập lại, không đổi tài khoản, không thử mật khẩu. Sau
  đó 3 chat mới liên tiếp trong một phiên duy nhất, không đóng tab giữa các chat.
- **Hạn mức:** không hết hạn mức Neon (hạn mức đã reset 1:45 sáng 30/11, không có
  báo hết hạn mức).
- **Từ chối:** không có câu hỏi nào bị từ chối.
- **Thời gian chạy:** 3 chat xong lúc 10:17 giờ VN.
- **Lưu ý quan trọng:** các hằng số cơ chế là SUY LUẬN THIẾT KẾ của Gemini,
  CHƯA kiểm chứng bằng playtest — phải ghi rõ điều này trong file.

### Chat 1 — Tuning cơ chế

Link: https://gemini.google.com/app/0bb6fe07331669c4
(Tiêu đề: "Sky Flick Mechanics Tuning Guide")

Mọi con số dưới đây là **suy luận thiết kế chưa kiểm chứng** của Gemini, không phải
kết quả đo. Đối chiếu với hằng số gốc Gemini vòng 7/8/9 và đề xuất của GPT vòng 1
(xem `AI-CONSULTATION-GPT.md` — chỉ điểm hội tụ mới chốt):

- **Giữ nguyên:** Base 100; ZoneMult 1.5 bullseye / 1.0 outer; SpeedMult 1.3 nếu
  reaction <350ms; StreakMult 1.5 ở 5 hit, 2.0 ở 10 hit; Slipstream Chain bonus 1.5×;
  Overdrive 45–60s; Attract Mode sau 20s idle; Reset ~16ms (test assert <50ms).
- **Thay đổi:** StreakMult 3.0 ở 20 hit → **2.5**, 4.0 ở 30 hit → **3.0**, cap 3.0×
  (tránh score bùng nổ); Slipstream Chain: mỗi 4–5 target (thay vì 3–4), deadline
  3.2s → **3.5s**, radius 34px → **36px**, khoảng cách tối đa giữa các node 100px,
  kích hoạt từ hit thứ 5, tắt sau 45s; Storm Decoy: từ giây 15, tối đa 1 decoy cùng
  lúc, tap trúng phạt phẳng **-200 điểm và KHÔNG reset streak** (thay vì mất điểm /
  bẻ streak); Overdrive: spawn interval 0.85s → 0.7s, decoy 40% spawn (2 decoy /
  5 target), SpeedMult dễ hơn <400ms; Precision Core: bullseye thu nhỏ -2px ở 20+
  hit, tối thiểu 14px; Outer target 44px, bullseye 18px.
- **Kỳ vọng người chơi booth lần đầu (60s):** 22–26 hit, 10–15 bullseye, 3–5 speed
  bonus, 3–4 chuỗi, hoàn thành chuỗi 35–55%, 1–2 lần tap decoy; điểm: lần đầu
  3.000–4.500; chơi tốt 5.000–6.500; expert 8.000–11.000; trần lý thuyết ~15.000–
  18.000 (bot perfect 18.000, thực tế con người không đạt).
- **Bot playtest đề xuất:** 4 bot (Novice 600ms, Casual 450ms, Skilled 300ms,
  Perfect 100ms) × 10 seed × 60s = 40 run, ~40 phút; log JSON (seed, hit/miss,
  reaction, flick px, chain status, decoy, score); ngưỡng quyết định: chain <30% →
  tăng deadline +0.3s / +2px; >70% → giảm -0.3s / -2px; top 10% score gấp >2.5×
  median → giảm StreakMult.
- **Điểm gãy khả năng cao nhất:** Slipstream Chain quá nhanh + bullseye quá nhỏ →
  người chơi lần đầu 0 chuỗi, cảm giác "trò chơi lừa mình" (xác suất 70%); dấu hiệu
  sớm: chain completion <20% ở bot Casual, median chain time >3.0s, bullseye hit
  rate <35%. Xếp hạng rủi ro: Chain 70%, Streak cliff 65%, Decoy 60%, Overdrive 55%,
  Precision Core 50%, Attract/Reset 45%, Audio 30%.
- **Roleplay giám khảo (nếu chứng minh được bằng test):** Tech 9/10, Design 7/10,
  Impact 8/10, Idea 8/10, Presentation 7/10 = 39/50, thắng Frenzy 32/50; nếu không
  chứng minh: tụt xuống 25–28/50 và thua Frenzy. Bằng chứng đổi ý giám khảo: video
  10 người chơi thật liên tiếp + bot sweep log.

### Chat 2 — Tối ưu tiêu chí chấm

Link: https://gemini.google.com/app/2b76eeb2d10a544e
(Tiêu đề: "Sky Flick Judging Criteria Strategy")

5 tiêu chí chấm nặng bằng nhau:

- **Technological Implementation:** test determinism mulberry32(utcDateSeed) giống
  nhau ở 2 browser context; Playwright test sync 2 tab (Play Station + TV
  Leaderboard) qua BroadcastChannel + localStorage trong 50ms, offline: true, zero
  network request; reset assert <50ms, 20 lần reset liên tiếp không leak; bằng chứng:
  tests/determinism.spec.ts, tests/booth-sync.spec.ts, tests/bot-playtest.spec.ts,
  docs/AI_WORKFLOW.md. Sai lầm thường gặp: nói "offline/fair" mà không chứng minh.
- **Design:** quy tắc "2-Second Readability" (chỉ title + nút Start pulsing + 1 dòng);
  mechanic tự giải thích bằng hình ảnh (Precision Core vòng trong tương phản cao;
  Chain đường dashed 1→2→3 + vòng countdown; Decoy silhouette gai xám-đen, không chỉ
  đổi màu, colorblind-safe; Overdrive viền xanh Cloud9 + pulse nhanh); Scouting Report
  dạng receipt chia sẻ được; audio 1.5–4 kHz cho hội trường ồn; bằng chứng:
  docs/DESIGN_SYSTEM.md, README screenshots, video 0:20–1:15 clip 45s không cắt.
- **Potential Impact:** Booth Operator Mode (?booth=1 hoặc Shift+B, kiosk lock, Attract
  Mode auto-demo); Scouting Report thành hook fan Cloud9 (cùng daily seed nên so được
  "tại sao thắng"); throughput ~50 người/giờ/trạm (60s + ~10s report + <1s reset),
  zero Wi-Fi, zero nhân viên; bằng chứng: BOOTH_RUNBOOK.md, video 1:15–1:35.
- **Quality of the Idea:** insight "pro aim không chỉ click nhanh mà là kiểm soát
  flick"; Daily Seed là spine thống nhất; bằng chứng: README đầu mục "The Core Idea:
  Wordle Meets Esports Aim Lab for Live Booths" + bảng 4 hàng mechanic → vấn đề booth.
  Sai lầm: feature bloat (4 mode, menu, shop) ngụy trang thành depth.
- **Presentation:** video 2:30–2:45 (0:00–0:20 hook, 0:20–1:15 gameplay, 1:15–1:35
  booth, 1:35–2:05 tech+AI workflow, 2:05–2:35 vì sao thắng + link); repo MIT LICENSE,
  demo link đầu README, GIF 5s, npm install && npm run dev, test link Incognito zero
  console error.
- **Pitch 1 đoạn (Idea):** hầu hết mini-game sự kiện thất bại vì nhầm feature count với
  fun — chôn người chơi dưới menu/settings/power-up; Sky Flick ngược lại: 1 mode, hiểu
  trong 2 giây, 60 giây, daily seed công bằng, Scouting Report biến mỗi lượt chơi thành
  câu chuyện "tại sao bạn thắng/thua" và streak kéo người chơi quay lại ngày mai —
  depth nằm ở mastery của 1 đường đua, không phải số mode.
- **Câu judge phải nhớ:** "Sky Flick is Wordle meets Aim Lab for live esports booths:
  one 60-second deterministic course, understood in 2 seconds, mastered over days."

### Chat 3 — AI Workflow Story ($1.000) + trình bày

Link: https://gemini.google.com/app/b728428852697d0b
(Tiêu đề: "Sky Flick AI Workflow Blueprint")

- **Thu thập bằng chứng TRONG Phase 1:** Real Prompt & Output Logs →
  docs/ai-log/YYYY-MM-DD-topic.md (1–2 lần/ngày, mỗi feature/refactor lớn); AI Mistake
  → Human Fix diffs → docs/ai-log/corrections.md + commit riêng (tối thiểu 3–5 case
  thật); Workflow Screenshots WebStorm + Junie CLI/Air → docs/assets/workflow/
  (1/milestone, 5–8 cái, 16:9, font 14–16pt); Short clips 10–15s (OBS/Game Bar 1080p)
  3–4 clip; Verification Receipts → docs/verification/ (Playwright log, bot sweep,
  reset/frame-time). Mẫu 4-beat: hỏi gì → AI sai gì → mình sửa gì → verify thế nào
  (ví dụ: AI dùng toLocaleDateString() làm vỡ determinism timezone → sửa
  Date.UTC(y,m,d) YYYY-MM-DD → test Playwright mock 2 timezone, assert 10 target
  (x,y) đầu giống nhau).
- **Video demo <3 phút, mục tiêu 2:35, 8 shot:** 0:00–0:15 hook booth (Attract Mode →
  click Start, không menu/tutorial); 0:15–0:40 gameplay + Chain + Decoy + Overdrive;
  0:40–1:00 daily seed (2 run cùng UTC date, 5 target đầu giống nhau, badge mulberry32
  + UTC dateSeed); 1:00–1:20 Scouting Report (Flick Distance, accuracy, reaction,
  streak); 1:20–1:45 booth proof (DevTools Network Offline, leaderboard tab cập nhật
  live qua BroadcastChannel + localStorage, Reset <1s ~16ms); 1:45–2:20 AI Workflow
  (WebStorm + Junie CLI/Air, diff fix thật, Playwright xanh); 2:20–2:35 end card
  (GitHub Pages + repo + license).
- **Methodology:** README tóm tắt + docs/METHODOLOGY.md (Design Philosophy & Booth
  Constraints; Technical Architecture & Determinism; Gameplay Mechanics & Tuning;
  Verification & QA) và docs/AI_WORKFLOW.md (Tooling Stack: vì sao WebStorm —
  TS/HTML5 Canvas/Web Audio, zero-install kiosk; vì sao KHÔNG Rider — Rider cho
  C#/.NET/Unity/Unreal, nặng/bundle bloat; vì sao Junie CLI/Air KHÔNG plugin IDE —
  plugin retiring 3/12/2026, CLI/Air future-proof/scriptable; Human-AI Division of
  Labor; 3 case study Prompt→Flaw→Fix).
- **5 cách mất bonus $1.000:** (1) viết story hồi tố sau khi build xong, không
  prompt/screenshot/commit trail; (2) kể "magic wand" — AI làm gì cũng đúng lần đầu,
  trông giả; (3) dùng tool AI generic/lỗi thời hoặc khoe plugin Junie IDE retiring thay
  vì WebStorm + Junie CLI/Air; (4) không có verification loop — chỉ show AI generate,
  không test; (5) chôn story trong wall-of-text 2.000 từ, không nhắc trong video (cần
  35s visual trong video + docs/AI_WORKFLOW.md dạng bảng/diff ngắn/hash commit).

### Chưa kiểm chứng / cần làm tiếp

- Mọi hằng số cơ chế (ZoneMult, SpeedMult, StreakMult, chain 3.2s/34px/1.5× hay
  3.5s/36px, decoy từ giây 15, Overdrive 45–60s, Reset ~16ms) vẫn là suy luận thiết
  kế; các giá trị "đã tune" và phân bố điểm ở Chat 1–2 cũng là đề xuất/mục tiêu, chưa
  có kết quả bot playtest hay người dùng thật nào cho các giá trị mới này. Cần chạy
  bot playtest (4 bot × 10 seed × 60s) và test người dùng thật trước khi đưa bất kỳ
  con số nào vào repo/video.
- Đối chiếu với số đo thật Phase 1 (bot playtest đã chạy: Fast 111.592 / Medium
  86.550 / Slow 16.363 với hằng số gốc) — điểm đo được cao hơn nhiều so với kỳ vọng
  của cả hai AI (GPT: trung vị 1.300–1.600; Gemini: lần đầu 3.000–4.500), dấu hiệu
  điểm đang nổ theo đúng cảnh báo của GPT về trần hệ số nhân. Cần tổng hợp hội tụ
  GPT + Gemini rồi chốt giá trị đo bằng bot playtest trước khi đưa vào build.
