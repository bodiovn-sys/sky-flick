# P002 — GPT: Tối ưu tiêu chí chấm (vòng 1)

- **Model:** GPT-6.2, reasoning High.
- **Ngày:** 30/11/2026 (cùng phiên với P001, P003).
- **Chat:** https://chatgpt.com/c/6b0cd5aa-786c-83ec-a59c-43a8aa014fa2
  (tiêu đề "Evaluate Judging Criteria").
- **Trạng thái ghi chép:** ý định tái dựng — **không phải nguyên văn**
  (nguyên văn chỉ trong lịch sử chat).

## Ý định đã hỏi

Đưa 5 tiêu chí chấm của Cloud9 (Technological Implementation, Design,
Potential Impact, Quality of the Idea, Presentation — trọng số bằng nhau) và
hỏi: với game Sky Flick hiện tại, bằng chứng mạnh nhất cho từng tiêu chí là
gì, thứ tự ưu tiên triển khai ra sao, và nếu thiếu thời gian thì cắt tính
năng nào trước.

## Response (tóm tắt — xem `AI-CONSULTATION-GPT.md` Chat 2)

- Tech: bằng chứng mạnh nhất là test determinism (cùng seed, 3 build/3 ngày
  giống hệt) + BroadcastChannel + Reset đã đo.
- Design: giữ UI tối thiểu; test 30 người thật không hướng dẫn (24/30 hiểu
  trong 2s, ≥50% hoàn thành 1 chuỗi, ≤20% chạm decoy).
- Ưu tiên: Tech > Design > Idea > Presentation > Impact.
- Cắt khi thiếu giờ: Slipstream Chain trước, rồi Storm Decoy; giữ scoring
  đã kiểm chứng + Precision Core + daily seed + streak + scouting report +
  leaderboard local + Reset <1s.
- Khẩu hiệu README (bản nháp): "Sky Flick is a 60-second aim trainer for
  physical booths. One mode, no tutorial, and a daily deterministic challenge
  with a personal scouting report."

## Quyết định nuôi

D010 (ưu tiên Tech > Design > Idea > Presentation > Impact), D014 (test
30 người), D017 (phạm vi local), D013 (video <3 phút).
