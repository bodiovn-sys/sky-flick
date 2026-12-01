# P005 — Gemini: Tối ưu tiêu chí chấm (vòng 1)

- **Model:** Gemini Neon.
- **Ngày:** 30/11/2026 (cùng phiên với P004, P006).
- **Chat:** https://gemini.google.com/app/2b76eeb2d10a544e
  (tiêu đề "Sky Flick Judging Criteria Strategy").
- **Trạng thái ghi chép:** ý định tái dựng — **không phải nguyên văn**
  (nguyên văn chỉ trong lịch sử chat).

## Ý định đã hỏi

Cùng 5 tiêu chí chấm như P002: bằng chứng mạnh nhất cho từng tiêu chí là
gì, thiết kế nào giúp người chơi hiểu trong 2 giây, và pitch nào làm giám
khảo nhớ.

## Response (tóm tắt — xem `AI-CONSULTATION-GEMINI.md` Chat 2)

- Tech: test determinism mulberry32(utcDateSeed) ở 2 browser context;
  Playwright sync 2 tab qua BroadcastChannel + localStorage trong 50ms,
  offline, zero network request; reset assert <50ms, 20 lần liên tiếp.
- Design: quy tắc "2-Second Readability"; mechanic tự giải thích bằng hình
  ảnh (Core tương phản cao, Chain đường dashed 1→2→3, Decoy silhouette gai
  xám-đen colorblind-safe, Overdrive viền xanh Cloud9).
- Impact: Booth Operator Mode (?booth=1 / Shift+B, kiosk lock, Attract
  auto-demo); throughput ~50 người/giờ/trạm; zero Wi-Fi, zero nhân viên.
- Idea: insight "pro aim không chỉ click nhanh mà là kiểm soát flick";
  Daily Seed là spine; sai lầm là feature bloat (4 mode, menu, shop).
- Pitch: "Sky Flick is Wordle meets Aim Lab for live esports booths: one
  60-second deterministic course, understood in 2 seconds, mastered over days."

## Quyết định nuôi

D010, D014, D017 — hội tụ với P002.
