# P001 — GPT: Tuning cơ chế (vòng 1)

- **Model:** GPT-6.2, reasoning High (cao nhất trong danh sách lúc hỏi).
- **Ngày:** 30/11/2026, 08:42–08:56 giờ VN (cùng phiên với P002, P003).
- **Chat:** https://chatgpt.com/c/6b0cd4b3-5d98-83ec-8d01-40064d690be9
  (tiêu đề "Tuning mechanics defensively"). Tài khoản hiển thị "Le" (bodiovn).
- **Trạng thái ghi chép:** ý định tái dựng từ bản tóm tắt tư vấn —
  **không phải nguyên văn prompt đã gửi** (nguyên văn chỉ trong lịch sử chat).

## Ý định đã hỏi

Đưa toàn bộ hằng số cơ chế hiện tại của Sky Flick (Base 100; ZoneMult 1.5/1.0;
SpeedMult 1.3/<350ms; StreakMult 5/1.5, 10/2.0, 20/3.0, 30/4.0; Slipstream
Chain bonus 1.5×, deadline 3.2s, radius 34px, mỗi 3–4 target; Precision Core
50%→30%; Storm Decoy từ giây 15; Overdrive 45–60s; Attract 20s idle) và hỏi:
các hệ số này có làm điểm nổ không, nên tune thế nào để điểm công bằng cho
người chơi booth lần đầu, và bot playtest nào kiểm chứng được các giá trị đó.

## Response (tóm tắt — toàn văn ý chính trong `AI-CONSULTATION-GPT.md` Chat 1)

- Trần tổng HitScore 1.6–2.0×; ZoneMult 1.35; SpeedMult 1.15/<450ms.
- Streak rút gọn 4/1.15, 8/1.25, 14/1.40, 20/1.60, bỏ mốc 30.
- Chain: deadline 4.5s, radius 38px, bonus 1.25×, mỗi 8 target.
- Core 36% từ giây 0; Decoy từ giây 30, tối đa 2, chỉ bẻ streak.
- Kỳ vọng: 40–55% bot novice hoàn thành chuỗi; điểm trung vị 1.300–1.600.

## Quyết định nuôi

D001–D008 (tổng hợp hội tụ với P004), D020–D027 (điểm chờ đo).

## Kiểm chứng

- D026 (trần tổng 2.0×): **ĐÃ ĐO 30/11 — LOẠI VĨNH VIỄN** (config B:
  C3 = 1,25 FAIL, Fast/Medium = 1,06×; `tests/results/run-B.json`).
- Các giá trị còn lại: đang đo bằng bot sweep Phase 2 (D020–D025).
- Mọi con số GPT ở đây là **đề xuất chưa kiểm chứng** cho tới khi có số đo.
