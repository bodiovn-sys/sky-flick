# FAILURE LOG — Sky Flick (Cloud9 x JetBrains)

Nhật ký lỗi + cách sửa, ghi TRONG lúc build (không hồi tố). Mỗi mục: ngày,
triệu chứng đo được, nguyên nhân đã xác minh, cách sửa, bằng chứng sửa xong.
File này là một phần của AI Workflow Story (bonus $1.000) — giám khảo cần
thấy quá trình thật, kể cả lỗi.

Quy tắc: chỉ ghi lỗi ĐÃ XẢY RA và ĐÃ XÁC MINH bằng số đo / log. Không ghi
lỗi tưởng tượng, không ghi "đáng lẽ".

---

## F-01 — Bot sweep: tab nền bị Chrome throttle rAF, điểm không so sánh được

- **Ngày:** 30/11/2026 (Phase 2, sweep O lần 1).
- **Triệu chứng đo được:** sweep 40 run, 3 target cùng 1 Chrome instance:
  mọi run báo `visibility=hidden`; cùng level 100ms, seed 20261202 cho
  62.811 điểm còn seed 20261203 cho 115.964 điểm (gần gấp đôi) — cùng một
  bot, cùng một level, chỉ khác seed.
- **Nguyên nhân đã xác minh:** chỉ 1 tab trong 1 Chrome được "active";
  các tab còn lại có `visibilityState=hidden` và Chrome throttle
  `requestAnimationFrame` ở đó (dù đã bật cờ
  `--disable-background-timer-throttling`). Game loop chạy qua watchdog
  interval 500ms một cách thô (mỗi tick chỉ spawn 1 target), target hết
  TTL trước khi bot kịp bấm → số lượng spawn/bấm thay đổi theo mức độ
  throttle, không theo seed hay kỹ năng. Số liệu sweep đó VÔ GIÁ TRỊ
  để so sánh config — đã HỦY toàn bộ 6 run đầu, không dùng vào quyết định
  nào.
- **Cách sửa:** 1 Chrome instance riêng cho mỗi worker (user-data-dir +
  CDP port riêng), mỗi Chrome chỉ có 1 tab game → tab luôn `visible`,
  rAF chạy đủ tốc độ. Thêm `Page.bringToFront` sau navigate. Thêm kiểm
  tra cứng: run nào báo `visibility != visible` thì chạy lại 1 lần, vẫn
  hidden thì ghi lỗi `hidden-tab` và LOẠI khỏi criteria — không bao giờ
  nhận số liệu từ tab ẩn.
- **Bằng chứng sửa xong:** smoke test 2 run song song (config O, level
  100 + 450, seed 20261201): cả 2 `vis=visible`; điểm 114.581 (100ms)
  và 87.863 (450ms) — khớp mốc Phase 1 (Fast 111.592 @150ms, Medium
  86.550 @400ms); determinism: seen=145 / chain=69 / decoy=8 / hits=145
  giống hệt nhau ở cả 2 level, `determinismWarnings: []`
  (`tests/results/smoke-O2.json`).
- **Bài học:** BAI-HOC.md §12 đã cảnh báo "tab ẩn bị Chrome throttle
  timer" — nhưng lỗi vẫn lặp lại ở dạng mới (nhiều target cùng 1 Chrome).
  Quy tắc mới: **mỗi worker bot = 1 Chrome process riêng**; kiểm tra
  `visibilityState` trong MỌI run bot, không chỉ run QA.

---

## F-02 — Bot chain-delay: khoảng cách bấm tính sai thời điểm + chain bị TTL ràng buộc

- **Ngày:** 30/11/2026 (Phase 2, sweep C).
- **Triệu chứng đo được (bug bot):** sweep C-A-baseline đầu tiên (bot
  chain-delay 300–500ms) cho chainRate = 1,0 — giống hệt plain bot.
  Nguyên nhân: 3 target của một chain spawn cùng lúc, bot quét thấy cả 3
  trong cùng một interval 50ms nên khoảng cách 300–500ms tính lúc LÊN
  LỊCH không tách được các cú bấm ra — cả 3 đều bấm sau ~450ms. Số liệu
  sweep đó đo sai chế độ, đã HỦY file `run-C-A-baseline.json` và chạy lại.
- **Cách sửa:** ép khoảng cách lúc BẤM (fire-time): mỗi cú bấm chain chờ
  tới `lastChainClick + gap` mới bấm, kiểm tra lại trong callback.
  Kiểm chứng: 1 run config A chain-delay, seed 20261201 → chainRate 0,
  23 chain thử / 0 hoàn thành, điểm 38.725 (plain bot: 66.001).
- **Phát hiện thiết kế (quan trọng hơn bug):** với khoảng cách bấm
  300–500ms, chain KHÔNG BAO GIỜ hoàn thành được — không phải do deadline
  3,2s mà do **TTL của target (550–950ms)**: cú bấm thứ 3 tới lúc
  ~1300ms sau khi spawn thì target đã biến mất. Mọi biến thể deadline /
  radius / tần suất / gate đều không sửa được điều này (chúng không đụng
  TTL). Nghĩa là: với người chơi bấm chậm (300–500ms/cú), Slipstream
  Chain là phần thưởng chỉ dành cho người bấm nhanh; với nhịp bấm cụm
  thực tế (150–250ms — 3 target nằm trong 34px nên tay di chuyển rất
  ít), cú thứ 3 tới lúc ~900ms, sống được ở đầu ván (TTL 950ms) nhưng
  không sống được ở cuối ván (TTL 550ms).
- **Hệ quả cho D023:** đo thêm mode `chain-delay-fast` (150–250ms, mô
  hình bấm cụm) để các biến thể phân biệt được; baseline 300–500ms giữ
  lại làm bằng chứng chain bị TTL ràng buộc. Nếu cả mode fast cũng cho
  tỉ lệ hoàn thành thấp ở mọi biến thể → quyết định tiếp theo phải là đổi
  TTL của chain target (cần vòng hỏi AI tiếp theo, không tự đổi trong
  Phase 2).
- **Bằng chứng:** `tests/results/smoke-chaindelay.json` (23 thử / 0 xong);
  code bot sửa trong `tests/bot-sweep.mjs` (fire-time gap).

## F-03 — Analyzer tính careless loss sai baseline (30/11/2026, Phase 2)

- **Triệu chứng:** `tests/analyze-sweeps.mjs` in loss của bot careless là
  22–27% (vượt band D025 5–15%), trong khi median điểm trong file chỉ mất
  0–5% so với baseline sạch.
- **Nguyên nhân:** `cleanByKey` gom TẤT CẢ file plain-bot theo thứ tự
  alphabet — run-O (median Casual 84.882) ghi đè run-A (66.001) cho cùng
  khóa level/seed, nên loss được tính với baseline O thay vì A.
- **Cách sửa:** baseline chỉ lấy config A plain (build đã chốt). Chạy lại
  analyzer cho loss đúng: pen0 3,6%/6,6% (c5/c10), pen200 2,1%/0,7%,
  cap1 0,2%/5,1%, cap2 2,0%/7,8% (median theo seed).
- **Bài học:** khi đọc log theo dõi sweep, dòng CRITERIA tail-1 có thể thuộc
  sweep vừa xong chứ không phải sweep đang chạy — gán số cho sweep phải
  đối chiếu tên file kết quả, không đối chiếu thứ tự log. (Một số ghi chép
  tay giữa chừng đã gán nhầm c5/c10 cho cap1/cap2; file JSON mới là chuẩn.)
