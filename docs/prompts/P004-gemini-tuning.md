# P004 — Gemini: Tuning cơ chế (vòng 1)

- **Model:** Gemini Neon (mạnh nhất trong gói Pro; giao diện hiển thị
  "4 Neon" / "Phân tích sâu hơn 4 Neon").
- **Ngày:** 30/11/2026, xong 10:17 giờ VN (cùng phiên với P005, P006).
- **Chat:** https://gemini.google.com/app/0bb6fe07331669c4
  (tiêu đề "Sky Flick Mechanics Tuning Guide").
- **Trạng thái ghi chép:** ý định tái dựng từ bản tóm tắt tư vấn —
  **không phải nguyên văn prompt đã gửi** (nguyên văn chỉ trong lịch sử chat).

## Ý định đã hỏi

Cùng bộ hằng số cơ chế như P001 (Base 100; ZoneMult 1.5/1.0; SpeedMult
1.3/<350ms; StreakMult 5/1.5, 10/2.0, 20/3.0, 30/4.0; Chain 1.5×/3.2s/34px/
mỗi 3–4; Core 50%→30%; Decoy từ giây 15; Overdrive 45–60s; Attract 20s;
Reset ~16ms) và hỏi: giữ gì, đổi gì, kỳ vọng người chơi booth lần đầu ra
sao, bot playtest nào kiểm chứng được, và điểm gãy khả năng cao nhất là gì.

## Response (tóm tắt — toàn văn ý chính trong `AI-CONSULTATION-GEMINI.md` Chat 1)

- Giữ: Base 100, ZoneMult 1.5/1.0, SpeedMult 1.3/<350ms, Streak 5/1.5 +
  10/2.0, Chain bonus 1.5×, Overdrive 45–60s, Attract 20s.
- Đổi: Streak 20/3.0 → **2.5**, 30/4.0 → **3.0**, cap streak 3.0×;
  Chain mỗi 4–5 target, deadline **3.5s**, radius **36px**, kích hoạt từ
  hit thứ 5, tắt sau 45s; Decoy từ giây 15, tối đa 1, phạt phẳng **-200
  và KHÔNG bẻ streak**; Core thu -2px ở 20+ hit, tối thiểu 14px.
- Kỳ vọng lần đầu: 22–26 hit, 3–4 chuỗi, hoàn thành chuỗi 35–55%, điểm
  3.000–4.500; trần lý thuyết ~15.000–18.000.
- Bot playtest đề xuất: 4 bot (100/300/450/600ms) × 10 seed × 60s = 40 run;
  chain <30% → +0.3s/+2px; >70% → -0.3s/-2px; top 10% >2.5× median →
  giảm StreakMult.
- Điểm gãy #1: Chain quá nhanh + bullseye quá nhỏ → người mới 0 chuỗi
  (xác suất 70%).

## Quyết định nuôi

D001–D008 (tổng hợp hội tụ với P001), D020–D027 (điểm chờ đo).

## Kiểm chứng

- D020: **ĐÃ ĐO 30/11 — CHỐT 20/2.5, 30/3.0 (config A)** (C2 = 1,21 PASS,
  C3 = 2,21 PASS; `tests/results/run-A.json`).
- D023 (chain 3.5s/36px/4–5/gate): đang đo bằng bot sweep Phase 2.
- Mọi con số Gemini ở đây là **suy luận thiết kế chưa kiểm chứng** cho tới
  khi có số đo. Đối chiếu Phase 1: bot đo được (Fast 111.592) cao hơn nhiều
  so với kỳ vọng của Gemini (expert 8.000–11.000) — dấu hiệu điểm đang nổ,
  đúng cảnh báo của GPT ở P001.
