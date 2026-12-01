# P006 — Gemini: AI Workflow Story + trình bày, bonus $1.000 (vòng 1)

- **Model:** Gemini Neon.
- **Ngày:** 30/11/2026 (cùng phiên với P004, P005).
- **Chat:** https://gemini.google.com/app/b728428852697d0b
  (tiêu đề "Sky Flick AI Workflow Blueprint").
- **Trạng thái ghi chép:** ý định tái dựng — **không phải nguyên văn**
  (nguyên văn chỉ trong lịch sử chat).

## Ý định đã hỏi

Cùng câu hỏi như P003: thu thập bằng chứng AI Workflow TRONG lúc làm (không
hồi tố sau khi build xong), cấu trúc METHODOLOGY.md / AI_WORKFLOW.md, và video
demo <3 phút quay những gì.

## Response (tóm tắt — xem `AI-CONSULTATION-GEMINI.md` Chat 3)

- Thu thập trong Phase 1: Real Prompt & Output Logs → docs/ai-log/
  YYYY-MM-DD-topic.md (1–2 lần/ngày); AI Mistake → Human Fix diffs →
  docs/ai-log/corrections.md + commit riêng (tối thiểu 3–5 case thật);
  Workflow Screenshots WebStorm + Junie CLI/Air → docs/assets/workflow/
  (1/milestone, 5–8 cái); clip 10–15s, 3–4 clip; Verification Receipts →
  docs/verification/ (Playwright log, bot sweep, reset/frame-time).
- Mẫu 4-beat: hỏi gì → AI sai gì → mình sửa gì → verify thế nào (ví dụ:
  AI dùng toLocaleDateString() làm vỡ determinism timezone → sửa
  Date.UTC(y,m,d) YYYY-MM-DD → test Playwright mock 2 timezone).
- Video 2:35, 8 shot: hook booth → gameplay + Chain + Decoy + Overdrive →
  daily seed (2 run cùng UTC date, 5 target đầu giống nhau) → Scouting
  Report → booth proof (Network Offline, leaderboard live, Reset <1s) →
  AI Workflow (WebStorm + Junie CLI/Air, diff fix thật, Playwright xanh) →
  end card.
- 5 cách mất bonus: viết story hồi tố; kể "magic wand" (AI đúng lần đầu);
  dùng tool AI generic/lỗi thời hoặc plugin Junie IDE retiring; không có
  verification loop; chôn story trong wall-of-text 2.000 từ.

## Quyết định nuôi

D012 (chuỗi bằng chứng — file này + `docs/ai-log/corrections.md` là một
phần của nó), D013, D018 — hội tụ với P003.
