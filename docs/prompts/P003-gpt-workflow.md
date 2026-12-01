# P003 — GPT: AI Workflow Story + trình bày, bonus $1.000 (vòng 1)

- **Model:** GPT-6.2, reasoning High.
- **Ngày:** 30/11/2026 (cùng phiên với P001, P002).
- **Chat:** https://chatgpt.com/c/6b0cd6ba-6294-83ec-9a3c-0ae29456913d
  (tiêu đề "AI Workflow Presentation Strategy").
- **Trạng thái ghi chép:** ý định tái dựng — **không phải nguyên văn**
  (nguyên văn chỉ trong lịch sử chat).

## Ý định đã hỏi

Hỏi cách trình bày câu chuyện AI Workflow để đủ điều kiện bonus $1.000
"Best AI-Powered Workflow Story": cần thu thập bằng chứng gì trong lúc làm
(cấu trúc repo, prompt/response/diff, failure log, verification), cấu trúc
AI_SHOWCASE.md và METHODOLOGY.md ra sao, video demo <3 phút quay những gì,
và những rủi ro mất uy tín nào cần tránh.

## Response (tóm tắt — xem `AI-CONSULTATION-GPT.md` Chat 3)

- Nguyên tắc: Human problem → Actual AI interaction (prompt, tool, model) →
  Code change (diff/commit) → Verification → Human judgment. Bằng chứng mạnh
  nhất là chuỗi truy vết P001 → response → P001.diff → test → commit.
- Cấu trúc repo: docs/METHODOLOGY.md, docs/AI_SHOWCASE.md, docs/DECISION_LOG.md,
  docs/TOOLCHAIN.md, docs/FAILURE_LOG.md, docs/EVIDENCE_INDEX.md, prompts/,
  diffs/, screenshots/, recordings/verification/.
- AI_SHOWCASE.md 800–1.100 từ, 9 mục; METHODOLOGY.md 250–400 từ.
- Video 2:55, 16:9: 60s ván liên tục + seed/streak/leaderboard + Booth Mode +
  Reset đo bằng frame + 35s bằng chứng AI workflow.
- 12 rủi ro mất uy tín (claim AI làm tất cả, chỉ khoe prompt thành công,
  prompt không nối được với code, trình bày giả thuyết như kết quả đo…).
- Đóng băng toolchain 48–72h trước hạn; không dùng Junie IDE plugin (retiring),
  không chuyển sang Rider.
- Cảnh báo cần đối chiếu Rules chính thức: bonus chỉ tính công cụ JetBrains
  IDEs/Junie/Air; điều kiện tuổi thành niên (Việt Nam: từ 18 tuổi).

## Quyết định nuôi

D012 (chuỗi bằng chứng AI Workflow — chính file này là một phần của nó),
D013 (video <3 phút), D018 (toolchain WebStorm + Junie CLI/Air).
