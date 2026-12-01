# KẾ HOẠCH CLOUD9 x JETBRAINS — SKY FLICK

_Lập: 29/11/2026 (giai đoạn lập kế hoạch sâu, theo dặn của user: làm chậm,
suy luận sâu các khả năng có thể xảy ra, đừng làm ẩu cho xong)._
_Cập nhật lần cuối: 30/11/2026 (tổng hợp hội tụ GPT+Gemini vòng 1 → tuning Phase 2:
`docs/AI-SYNTHESIS-ROUND1.md` + `docs/DECISION_LOG.md`)._

---

## 1. RULES ĐÃ KIỂM CHỨNG (nguồn chính thức, đọc trực tiếp 29/11/2026)

- **Trang Rules:** https://cloud9.devpost.com/rules (crawl 29/11/2026 15:32 UTC,
  đọc toàn văn 519 dòng) · **Trang chính:** https://cloud9.devpost.com/ ·
  **Submission Specifics:** https://cloud9.devpost.com/details/submission-specifics
- **Hạn nộp:** 12/1/2027 11:00 PT = **02:00 thứ Tư 13/1/2027 giờ VN**
  (PT = UTC-8). Chấm: 27/1–3/2/2027. Công bố: ~8/2/2027.
- **Giải ($25.000 tiền mặt, 7 giải):** Best mỗi hạng mục ×3 = $6.000 +
  $100 gift card Cloud9 Store + All Products Pack 1 năm + vé GDC + trip GDC
  (vé máy bay khứ hồi economy + khách sạn tối đa 5 đêm, San Francisco);
  Runner-up mỗi hạng mục ×3 = $2.000 + gift card + pack; Bonus Best
  AI-Powered Workflow Story = $1.000 + gift card + pack. Một project tối đa
  1 giải hạng mục + tối đa 1 giải bonus. **Mục tiêu thực tế: Best hoặc
  Runner-up Category 3 ($6.000 / $2.000), cộng bonus $1.000 nếu câu chuyện
  workflow tốt.**
- **Eligibility — Việt Nam ĐƯỢC thi (đã kiểm chứng §3 Rules).** Loại trừ:
  Brazil, Quebec, Nga, Crimea, Cuba, Iran, Triều Tiên + nước bị OFAC cấm
  vận toàn diện. Việt Nam không nằm trong danh sách. Điều kiện: đủ tuổi
  trưởng thành nơi cư trú; solo, team, hoặc tổ chức đều được; một người
  được tham gia nhiều team và cả solo.
- **Yêu cầu "JetBrains tool" (§4 + Submission Specifics):** project phải
  dùng ít nhất một JetBrains tool: IDE (IntelliJ IDEA, PyCharm, WebStorm,
  Rider, DataGrip), JetBrains Air (standalone app, IDE plugin, web, CLI),
  hoặc AI Coding Agent Junie. Được dùng nhiều tool JetBrains, được dùng
  thêm editor khác. **Category 3 ghi "Rider highly recommended" — là
  khuyến nghị, KHÔNG phải bắt buộc** (xem phân tích ở mục 2).
- **Category 3 — Event Mini Game (Submission Specifics):**
  - Nhanh & gây nghiện: một lượt chơi dưới 3 phút, replayability cao.
  - Trực quan & dễ tiếp cận: điều khiển đơn giản (mouse-only point-and-click,
    phím mũi tên, hoặc một nút), ai cũng hiểu ngay không cần tutorial.
    (Ví dụ trong brief: aim-trainer, reaction game nhịp nhanh.)
  - Sẵn sàng cho booth: reset sạch giữa các lượt chơi, chạy ổn định
    trong thời gian dài.
  - Cảm hứng theme: Cloud9, JetBrains, VALORANT, LoL, hoặc concept gaming
    khác; theme không bắt buộc. Nếu lấy cảm hứng từ game Riot thì phải
    dùng tên/artwork/assets/presentation GỐC, không tái tạo nội dung Riot,
    và tuân thủ Riot developer policies.
  - Nâng cấp: (1) showcase kỹ năng gamer thật sự hữu ích (aim-trainer,
    flick-shot tester, reaction-time drill); (2) **local live leaderboard**
    hiển thị trên màn hình riêng tại booth, lưu/cập nhật local không cần
    Wi-Fi — brief ghi rõ đây là "a massive plus".
  - Ban giám khảo cần thấy: vòng lặp chơi hoàn chỉnh (start → play →
    ending/score screen rõ ràng) + chứng minh phù hợp dùng lặp lại ở
    booth (reset sạch, chạy ổn định).
- **Submission Requirements (§4):**
  - Repo công khai trên GitHub/GitLab/Bitbucket, chứa toàn bộ source,
    assets, hướng dẫn chạy. **Khuyến khích commit cả folder `.idea`,
    `.junie` hoặc `.air` làm bằng chứng.**
  - Repo phải public + open source: có file license, GitHub detect được,
    hiển thị ở About section.
  - Text description: giải thích features + chứng minh đã dùng ít nhất
    một JetBrains tool.
  - Link demo chạy được nếu là website; nếu không thì link build mà
    giám khảo truy cập được (repo + hướng dẫn cài, itch.io, download link).
  - **Demo video < 3 phút**, public trên YouTube, cho thấy project chạy
    trên thiết bị nó được build cho; không chứa trademark bên thứ ba hay
    nhạc/material có bản quyền nếu không có phép.
  - Methodology write-up: giải thích ngắn approach + tool giải quyết vấn
    đề của hạng mục thế nào.
  - Bonus prize: URL trực tiếp tới case study/blog post/social post/
    video ngắn HOẶC file write-up trong repo public (vd `AI_SHOWCASE.md`),
    kể trải nghiệm dùng JetBrains IDEs / Junie / Air.
  - Tất cả tài liệu bằng tiếng Anh (hoặc kèm bản dịch tiếng Anh).
  - Project phải mới, HOẶC nếu đã tồn tại trước 17/11/2026 thì phải được
    update ĐÁNG KỂ sau ngày đó (feature mới, redesign lớn, hỗ trợ data mới).
    Bug fix / sửa docs KHÔNG tính.
  - Project dùng/tái tạo nội dung Riot phải tuân thủ Riot policies, dùng
    tên/artwork/assets/presentation gốc.
- **Tiêu chí chấm (§6) — 2 vòng:**
  - Stage One (pass/fail): project có hợp theme ở mức cơ bản + có áp dụng
    JetBrains tools ở mức hợp lý không.
  - Stage Two — 5 tiêu chí **nặng bằng nhau**:
    1. **Technological Implementation:** dùng JetBrains tools kỹ và khéo
       đến đâu; có phải implementation thật, không tầm thường, chạy được.
    2. **Design:** trải nghiệm sản phẩm hoàn chỉnh, mạch lạc — không chỉ
       là proof-of-concept kỹ thuật.
    3. **Potential Impact:** có giải quyết vấn đề thật cho đối tượng thật
       không, và demo có chứng minh được không.
    4. **Quality of the Idea:** concept sáng tạo/novel, khác concept có sẵn.
    5. **Presentation:** video demo rõ ràng end-to-end; pitch nói rõ vấn
       đề, đối tượng, vì sao quan trọng; dễ theo dõi.
  - Hòa điểm: so tiêu chí 1 trước, rồi lần lượt các tiêu chí sau, rồi
    hội đồng bỏ phiếu. Bonus prize chấm theo mức độ rõ ràng/đầy đủ khi
    kể cách dùng JetBrains IDEs / Junie / Air.
- **Testing (§4):** phải cho giám khảo truy cập project chạy được (link
  website, demo, hoặc test build), miễn phí, không giới hạn, đến hết
  Judging Period. Giám khảo KHÔNG bắt buộc phải test — có thể chỉ chấm
  theo text/images/video. (→ demo link phải sống, nhưng video mới là thứ
  chắc chắn được xem.)
- **Tiền thưởng (§8):** trả cho người thắng sau khi hoàn tất winner
  affidavit + forms (hạn trả forms: 10 business days sau khi nhận);
  tiền mặt gửi qua bưu điện tới địa chỉ người thắng HOẶC chuyển khoản
  điện tử tới bank account; giao trong 60 ngày sau khi nhận đủ forms.
  Người thắng ngoài Mỹ có thể phải nộp **W-8BEN**; chịu phí nhận tiền và
  thuế ở nước mình. **"PayPal" KHÔNG xuất hiện trong Rules** — theo
  Devpost Help Centre thì người thắng có thể chọn PayPal/Payoneer/Wise
  tùy nước, nhưng KHÔNG đảm bảo 100% từ văn bản Rules (giống Reddit).
  GDC trip: người thắng tự lo visa Mỹ; không đi được thì mất phần GDC
  nhưng vẫn giữ tiền mặt.
- **Lưu ý khác:** Rules có thể thay đổi bất cứ lúc nào (§11.5) — phải
  đọc lại Rules tuần nộp bài. Nếu điều khoản mơ hồ thì gửi yêu cầu làm rõ
  bằng văn bản (§11.6). Mỗi người được nộp nhiều submission, mỗi cái phải
  khác biệt đáng kể. IP vẫn thuộc người nộp; sponsor/Devpost/JetBrains
  được license không độc quyền để chấm + quảng bá 3 năm.
- **Đăng ký:** Join Hackathon trên Devpost (tài khoản bodiovn đã có) →
  nhận 1 All Products Pack Code + 1 AI Ultimate Code (while supplies
  last); code trial gửi email **trong 5 business days** sau khi đăng ký.
  Mở khóa 2 tháng AI Ultimate cần IDE license / All Products Pack /
  trial / EAP; student license không dùng được.
- **Số người tham gia:** không hiển thị trên trang đã fetch 29/11 —
  KHÔNG bịa con số. Cloud9 là giải lớn, năm ngoái có dev toàn thế giới
  tham gia (theo trang chính: "round two").

---

## 2. NGHIÊN CỨU JETBRAINS TOOL — LỰA CHỌN

| Tool | Dùng cho gì | Đánh giá cho game web này |
|---|---|---|
| **WebStorm** (IDE JS/TS) | IDE chính: edit, debug, inspections, refactoring, test runner, Git | ✅ **CHỌN — primary.** Game web chạy thẳng từ IDE, zero build step. Nằm trong danh sách tool đủ điều kiện của Rules. |
| **Junie** (AI coding agent) | Agent viết code/test/docs; chạy trong IDE, CLI, GitHub Actions, GitLab CI | ✅ **CHỌN — qua Junie CLI / JetBrains Air.** Viết test suite, refactor scoring, draft docs. |
| **JetBrains Air** | Orchestrator: chạy nhiều agent song song (Codex, Claude Agent, Gemini CLI, Junie) trong git worktree / Docker / cloud; review trước khi apply | ✅ **CHỌN — orchestrator + câu chuyện bonus prize.** |
| Rider (.NET/Unity IDE) | IDE game .NET/Unity; Category 3 ghi "highly recommended" | ❌ **KHÔNG chọn.** Rider là IDE .NET/Unity — game Unity cần download + install, tệ cho booth (cần mở ngay trong browser, không cài đặt) và tệ cho giám khảo test. "Highly recommended" là khuyến nghị, không phải điều kiện bắt buộc: Rules liệt kê WebStorm rõ ràng, Stage One chỉ cần "reasonably applies the required JetBrains tools". Mitigation: giải thích lựa chọn này trong Tooling Explanation + dùng sâu 3 tool JetBrains (WebStorm + Junie + Air) + commit `.idea`/`.junie` làm bằng chứng. |
| IntelliJ IDEA / PyCharm / DataGrip | IDE Java/Kotlin, Python, DB | Không phù hợp game web JS. Không chọn. |

**Cạm bẫy thời gian — Junie plugin sắp nghỉ (đã kiểm chứng 29/11):**
Junie IDE plugin **retiring — trên IDE 2026.3 đã tắt, trên 2026.2 ngừng
hoạt động ngày 3/12/2026**. Junie không biến mất: nó sống tiếp trong
JetBrains Air và Junie CLI (`npm install -g @jetbrains/junie`). →
**Build này dùng Junie CLI / Air ngay từ đầu, KHÔNG bao giờ phụ thuộc
vào Junie plugin.** Ghi rõ trong README + AI_SHOWCASE.md (cũng là bằng
chứng mình nắm rõ hệ sinh thái JetBrains — điểm cộng cho tiêu chí 1).

---

## 3. BA CONCEPT — CHẤM THEO 5 TIÊU CHÍ (thang 1–5, nặng bằng nhau)

### Concept A — "Sky Flick" (aim trainer + daily seed + flick analytics + local leaderboard) ⭐ CHỌN
- **Mô tả:** Aim trainer 60 giây: target hiện lên, tap trước khi biến
  mất. Hit nối combo (multiplier tối đa ×5), hit nhanh được speed bonus,
  miss reset combo. Hết round có scouting report: score, accuracy,
  reaction trung bình/tốt nhất (ms), best combo, flick dài nhất. Daily
  mode seed theo ngày UTC (cùng sequence cho mọi người — như Knot).
  Leaderboard local top 8 + trang leaderboard màn hình riêng. Booth mode
  (`?booth=1`): attract screen + auto-reset 15s.
- **Tái dùng từ Knot:** mulberry32 + dateSeed UTC, streak ngày liên tiếp,
  localStorage pattern, tách pure logic khỏi DOM để test bằng Node, test
  harness kiểu 60/60. (Chỉ tái dùng *hạ tầng*, game là game MỚI — tránh
  bẫy "significantly updated" ở mục 4.)
- **Chấm:**
  - Tech Implementation: **4** — WebStorm + Junie + Air dùng sâu, logic
    tách test được, seeded RNG, leaderboard local, booth mode. Trừ 1 vì
    không dùng Rider (khuyến nghị của hạng mục).
  - Design: **5** — vòng lặp hoàn chỉnh attract → play → score →
    leaderboard → auto-reset; đúng brief "dưới 3 phút, hiểu ngay, không
    tutorial".
  - Potential Impact: **5** — giải đúng vấn đề thật của booth (game 2
    giây hiểu, 1 phút chơi, muốn chơi lại, xếp hàng thành đối thủ);
    flick/reaction là kỹ năng thật của game thủ; leaderboard local không
    Wi-Fi là "massive plus" trong brief.
  - Quality of the Idea: **3** — aim trainer là thể loại có sẵn (chính
    brief nêu ví dụ aim-trainer). Điểm mới: daily seed chia sẻ + flick
    analytics dạng scouting report + leaderboard booth. Không phải concept
    độc nhất, nhưng fit brief hoàn hảo.
  - Presentation: **5** — demo end-to-end trong <3 phút rất dễ: một round
    60s quay là xong, pitch rõ (vấn đề booth → đối tượng fan → vì sao).
  - **Tổng: 22/25**

### Concept B — "Knot Rush" (port Knot of the Day sang booth: puzzle 5×5, blitz 90s)
- **Mô tả:** Lấy nguyên game Knot (xoay tile nối sợi), thêm blitz 90s,
  leaderboard local, booth mode, đổi theme sang Cloud9.
- **Tái dùng từ Knot:** gần như toàn bộ game.js.
- **Chấm:** Tech 3, Design 5, Impact 3, Idea **2**, Presentation 5 → **18/25**
- **Vì sao loại:**
  - **Rủi ro eligibility:** Rules yêu cầu project mới HOẶC update ĐÁNG
    KỂ sau 17/11/2026; reskin + blitz có thể không được tính là
    "significantly updated" — quyết định thuộc về sponsor/Devpost.
    Knot đã nộp Reddit 29/11 — cùng một game nộp 2 hackathon trông như
    double-dipping, giám khảo có thể trừ nặng.
  - **Idea thấp nhất:** cùng một game, khác skin — novelty gần như bằng 0.
  - **Nhịp chậm:** puzzle 5×5 không hợp "fast-paced reaction game" mà
    brief muốn; một round puzzle khó gọn trong cảm giác "chơi nhanh".

### Concept C — "Spike Reaction Drill" (reaction + decoy: tap đúng target, tránh decoy, tốc độ tăng dần)
- **Mô tả:** Target đúng xen lẫn decoy; tap nhầm decoy mất combo; tốc
  độ tăng dần; đo reaction ms; daily seed; leaderboard local.
- **Chấm:** Tech 4, Design 4, Impact 4, Idea 4, Presentation 4 → **20/25**
- **Vì sao không chọn:** decoy layer làm luật chơi khó hiểu ngay — vi
  phạm yêu cầu "intuitive, no tutorial" của brief (người chơi booth
  không đọc hướng dẫn; tap nhầm decoy gây bực, không gây nghiện). Phức
  tạp hơn A nhưng không mạnh hơn ở tiêu chí nào ngoài Idea (+1), đổi
  lại Design và Presentation đều -1. A là lựa chọn an toàn + fit hơn.

**Kết luận: chọn Concept A — Sky Flick.** Lý do gộp: fit brief ở cả 5
điểm "take it to the next level" (aim-trainer + flick-shot tester +
reaction-time drill + local leaderboard không Wi-Fi), tái dùng hạ tầng
Knot mà vẫn là game mới hoàn toàn (không dính bẫy eligibility), demo
dễ nhất trong 3 concept, và scouting report cho nó một góc "coaching"
nối với thế giới Cloud9 (reaction time là metric scouting thật).

### 3b. CẢNH BÁO CẠNH TRANH — ĐÃ KIỂM CHỨNG 29/11 (sau khi chọn concept)

Tìm GitHub `sky-flick` ngày 29/11 phát hiện **ít nhất 3 repo Category 3
cùng concept flick-shot aim trainer**, đã public trước mình:

| Repo | Ngày tạo | Mức độ hoàn thiện |
|---|---|---|
| `qiangsi/c9-flick-trainer` | 18/11/2026 | Tối giản: 1 file `index.html` 27KB + README + LICENSE + `.idea`. Không tests, không leaderboard file, không methodology. |
| `edwinibnu97/cloud9-flick-shot` | 25/11/2026 | "Cloud9 Flick Shot — 60-second aim trainer" (chưa đọc sâu). |
| `farhanstar89-glitch/cloud9-flick-shot-frenzy` | 22/11/2026 | **Rất mạnh — "Frenzy":** 4 mode (Precision, Reflex, Chaos, Track — Track là tracking, khác biệt thật), golden target + FRENZY ×2, combo ×5, booth display Top 10 live (BroadcastChannel + storage event, tab theo mode auto-cycle 8s), attract mode, auto-pause, staff reset, WebAudio synthesized sound, Playwright smoke test + bot playtest 4 cấp độ + báo cáo tuning đo được, WebStorm headless inspection 0 errors, gameplay.gif, JUDGE-PATH-TEST.md, AI_SHOWCASE + METHODOLOGY + SUBMISSION-DRAFT-V2, đã deploy GitHub Pages. |

**Hệ quả cho Sky Flick (nói thẳng):**
- Điểm Idea của Concept A không còn là 3 chắc chắn — **điều chỉnh xuống
  ~2.5–3**, tổng **~21/25** (vẫn cao nhất trong 3 concept: B 18, C 20).
  Aim trainer giờ là concept đông đúc nhất Category 3.
- **Mục tiêu thực tế điều chỉnh:** Best ($6.000) khó hơn dự tính vì
  Frenzy đã rất hoàn thiện; **Runner-up ($2.000) + bonus workflow
  ($1.000) là mục tiêu thực tế hơn.** Vẫn làm hết sức cho Best.
- **Điểm khác biệt sống còn (phải có, phải nhấn mạnh trong video +
  description):** (1) **daily seed** — Frenzy không có (mode của họ
  random); (2) **streak ngày liên tiếp**; (3) **scouting report với
  flick distance** (Frenzy có avg reaction + rank S/A/B/C, không có
  flick distance); (4) **đơn giản tuyệt đối** — 1 mode, hiểu trong
  2 giây, đúng yêu cầu "no tutorial" của brief (Frenzy 4 mode + golden
  + frenzy + decoy phức tạp hơn với người chơi booth lần đầu).
- **Parity workstream (học quy trình của Frenzy, KHÔNG copy feature
  signature của họ — golden target/FRENZY/Track là của họ):** thêm vào
  Phase 3: (a) bot playtest scripted ở nhiều cấp độ + báo cáo tuning đo
  được; (b) WebStorm headless inspection report (0 errors); (c) gameplay
  GIF cho README; (d) JUDGE-PATH-TEST.md (30 giây từ link tới lúc chơi);
  (e) leaderboard sync thêm BroadcastChannel (hiện chỉ có storage event
  + poll 2s). Những thứ này là quy trình, không phải copy game.
- Tìm kiếm trên chỉ dùng từ khóa "sky-flick" (top 8 kết quả) — số đối
  thủ thật có thể còn nhiều hơn. Không bịa con số tổng.

| R21 | Tạo repo: GitHub App token KHÔNG có quyền tạo repository (403 "Resource not accessible by integration") | `create_repository` trả 403, kiểm tra lại repo 404 | **ĐÃ GIẢI QUYẾT 30/11 08:49:** repo `sky-flick` đã tạo xong qua trình duyệt cloud github.com/new — Public, trống (0 commit), branch main (https://github.com/bodiovn-sys/sky-flick). **Push đang chờ duyệt:** 19 file đã chuẩn bị (manifest /tmp/sky-flick-paths.txt) nhưng thẻ duyệt đẩy code hết hạn 09:20 trước khi user bấm — chưa có file nào lên GitHub; cần user duyệt lại hoặc bảo thử lại, rồi bật GitHub Pages. Không dùng PAT/gh auth (connector cấm). |

---

## 4. RỦI RO — DẤU HIỆU CẢNH BÁO SỚM + PLAN DỰ PHÒNG

| # | Rủi ro | Dấu hiệu cảnh báo sớm | Dự phòng |
|---|---|---|---|
| R1 | Hiểu sai yêu cầu tool: giám khảo trừ điểm vì không dùng Rider ("highly recommended") | Không quan sát được trực tiếp — chỉ biết sau chấm | Dùng sâu 3 tool JetBrains (WebStorm + Junie + Air); commit `.idea`/`.junie`; Tooling Explanation giải thích rõ vì sao WebStorm (booth game cần mở ngay trong browser, không install; Unity build cần download — tệ cho booth và cho giám khảo test) |
| R2 | Junie plugin chết 3/12/2026 giữa lúc build | IDE báo plugin disabled / Junie không chạy | Dùng Junie CLI / Air ngay từ đầu; không phụ thuộc plugin (đã ghi trong guidelines + README) |
| R3 | Rules thay đổi (§11.5 cho phép đổi bất cứ lúc nào) | — | Đọc lại Rules tuần nộp bài (5–10/1); đã lưu snapshot Rules 29/11 trong mục 1 làm bằng chứng |
| R4 | Eligibility Việt Nam bị đổi | Rules mới thêm Việt Nam vào danh sách loại | Kiểm tra lại §3 khi đọc lại Rules; nếu bị loại thì dừng ngay, chuyển sang Arbiter/HackTheFashion |
| R5 | "Significantly updated" — không áp dụng vì Sky Flick là game MỚI, nhưng nếu ai đó nhầm với Knot | Giám khảo hỏi về quan hệ với Knot | README ghi rõ lineage: chỉ tái dùng seeded-RNG/date-seed utilities, game là mới; repo mới hoàn toàn, không fork Knot |
| R6 | Trademark/IP: tên/artwork Cloud9, Riot | — | Tên/art gốc hoàn toàn; không dùng logo Cloud9 (chỉ text thuần), không dùng asset/tên/map VALORANT/LoL; video không nhạc có bản quyền, không trademark bên thứ ba |
| R7 | Demo video: quá 3 phút / không public YouTube / nhạc bản quyền | — | Quay rough cut 20/12; final cut 7/1; script < 2'30"; không nhạc hoặc nhạc tự làm; kiểm tra link public từ trình duyệt ẩn danh |
| R8 | Repo không đủ điều kiện: quên license / license không detect được | GitHub About không hiện license | MIT LICENSE ở root từ ngày đầu; kiểm tra About section hiện "MIT" ngay sau khi tạo repo |
| R9 | Demo link chết / giám khảo không test được | GitHub Pages lỗi, link sai | Host GitHub Pages (static, zero dependency); test link từ trình duyệt sạch; repo là fallback build (clone + mở index.html là chạy) |
| R10 | Nhầm múi giờ deadline (11:00 PT 12/1 = 02:00 VN 13/1) | — | Hạn nội bộ: nộp xong **10/1/2027**; buffer 11–12/1 chỉ để sửa nếu Devpost báo lỗi |
| R11 | Stage One fail: không hợp theme / không áp dụng JetBrains tools | — | README + video + description nêu rõ theme booth + 3 tool JetBrains ngay 10 giây đầu video |
| R12 | Leaderboard 2 màn hình không đồng bộ | Test 2 cửa sổ: điểm không hiện bên leaderboard | `storage` event + poll 2s; test 2 cửa sổ cùng máy trước 20/12; ghi rõ leaderboard dùng cho màn hình thứ hai TRÊN CÙNG MÁY (khác máy thì không đồng bộ — đó là giới hạn có chủ đích, không phải bug) |
| R13 | Scope creep: multiplayer, backend, GRID data | Có ý định thêm feature "cho hay" | GRID data là optional và KHÔNG cần cho Cat 3; không backend, không multiplayer; feature mới phải qua test "có giúp fan ở booth trong 60 giây không?" |
| R14 | Code trial JetBrains về chậm (email trong 5 business days) | Đăng ký muộn → code về sau khi build bắt đầu | Đăng ký Devpost NGAY trong tuần này (30/11–5/12); build không phụ thuộc code (dùng WebStorm trial/EAP + Junie CLI trước) |
| R15 | Chồng lịch với Arbiter (21/12), HackTheFashion (1/1), Codegeist (23/12) + Muse Office | Tiến độ Cloud9 chậm lại giữa tháng 12 | Lịch dưới đây đã chừa: Cloud9 làm core trong đầu tháng 12, giữa-cuối tháng 12 làm nhẹ (docs/video script), đầu tháng 1 hoàn thiện + nộp. Không để Cloud9 phụ thuộc các cuộc khác. |
| R16 | GDC trip cần visa Mỹ (nếu thắng Best) | — | Tiền mặt không bị ảnh hưởng (không đi được thì chỉ mất phần GDC). Ghi rõ trong báo cáo để user biết trước. |
| R17 | Trả thưởng: PayPal không đảm bảo trong Rules | — | Rules chỉ nói mailed check / bank transfer; Devpost Help Centre nói có thể chọn PayPal/Payoneer/Wise tùy nước. Không hứa trước phương thức cụ thể. |
| R18 | Giám khảo có thể không test game, chỉ chấm text/images/video | — | Video phải tự đứng được: quay full loop end-to-end, không dựa vào việc giám khảo sẽ bấm thử. README + ảnh chụp màn hình rõ ràng. |
| R19 | Mật độ đối thủ Category 3 cao (Unity game dùng Rider) | — | Điểm khác biệt: instant-play trên web + daily seed + scouting analytics + leaderboard không Wi-Fi. Nhấn mạnh 4 điểm này trong video + description. |
| R20 | Repo mới: GitHub App chưa có quyền push (App chỉ thấy repo đã chọn lúc cài) | `push_files` báo không có quyền / repo không thấy | Tạo repo xong kiểm tra quyền ngay; nếu App chưa thấy repo mới thì user thêm repo vào App installation (Settings → GitHub App) rồi push lại; skeleton local vẫn an toàn trong `~/workspace/cloud9/` |

---

## 5. KIẾN TRÚC

- **Stack:** vanilla HTML + CSS + JavaScript, zero dependency, zero
  build step, zero backend. Mở từ static host (GitHub Pages), chạy
  offline hoàn toàn.
- **Tách logic khỏi DOM (học từ Knot):** pure logic ở đầu `game.js`
  (spawn, scoring, streak, leaderboard) — không chạm DOM, test bằng
  Node (`npm test`). DOM wiring tách riêng ở dưới, chỉ chạy trong
  browser. Mọi rule gameplay mới đều có test trước/kèm theo.
- **Seeded RNG:** `mulberry32` + `dateSeed` UTC (tái dùng từ Knot) —
  Daily mode cùng sequence cho mọi người; Practice mode seed ngẫu nhiên.
- **Scoring:** hit = 100 × multiplier (combo, mỗi 5 hit liên tiếp +1,
  tối đa ×5) + speed bonus (reaction <300ms +50, <500ms +25). Miss
  (tap khoảng trống) reset combo. Target hết hạn tự biến mất, không phạt
  combo.
- **Difficulty ramp tuyến tính trong 60s:** spawn interval 750ms → 380ms,
  target TTL 950ms → 550ms.
- **Leaderboard:** localStorage `skyflick.scores.v1` (top 8, tie-break
  bằng avg reaction thấp hơn); `skyflick.daily.v1` (streak ngày liên tiếp
  theo UTC). `leaderboard.html` đọc cùng key, refresh qua `storage`
  event + poll 2s — cho màn hình thứ hai cùng máy.
- **Booth mode:** `index.html?booth=1` — attract screen, tap anywhere
  để chơi, auto-reset 15s sau mỗi round, tag auto "BOOTH".
- **Cấu trúc repo:**
  - `index.html` — game (attract → play → score)
  - `game.js` — logic + UI (440 dòng, đã có test)
  - `style.css` — art gốc, CSS thuần, không external asset
  - `leaderboard.html` — leaderboard màn hình lớn
  - `tests/game.test.cjs` — Node test suite
  - `package.json` — `npm test` / `npm run check` / `npm start`
  - `README.md` (EN, cho giám khảo) · `METHODOLOGY.md` (EN) ·
    `AI_SHOWCASE.md` (EN, bonus prize) · `docs/PLAN.md` (file này)
  - `.idea/` (WebStorm project files) · `.junie/` (guidelines + plans)
  - `LICENSE` (MIT) · `.gitignore`
- **Demo hosting:** GitHub Pages từ branch `main` (root). Cần bật trong
  repo Settings → Pages (bước setup, làm khi repo đã tạo).
- **JetBrains workflow:** WebStorm (IDE chính) + Junie CLI / Air
  (agent viết test, refactor scoring, draft docs; plan lưu
  `.junie/plans/`) + Air orchestrate các session song song (logic /
  leaderboard view / tests, mỗi cái review trước khi apply).

---

## 6. LỊCH BUILD (29/11/2026 → 13/1/2027, nộp nội bộ 10/1)

_Nhịp: làm chậm, chắc, song song với Muse Office. Không dồn deadline._

| Thời gian | Việc | Xong khi… |
|---|---|---|
| **29–30/11** | **Phase 0 — Planning (task này).** Rules kiểm chứng, chọn tool, 3 concept + chấm, rủi ro + dự phòng, skeleton local + repo public. **Đăng ký Devpost ngay** (tài khoản bodiovn đã có) để nhận JetBrains codes (email trong 5 business days). | Repo public có skeleton, test xanh, plan này xong |
| **1–6/12** | **Phase 1 — Core loop.** Spawn engine, scoring/combo, timer 60s, 3 màn hình (attract/play/score), HUD, hit/miss, end screen. Test suite mở rộng theo từng rule. | Chơi được full round từ attract → score, `npm test` xanh |
| **7–13/12** | **Phase 2 — Tuning + đo + docs AI Workflow.** (Daily seed / streak / leaderboard / booth mode đã xong sớm trong Phase 1 — xem §7.) Áp tuning đã chốt (D001–D019 + D020–D027 đã đo xong 30/11: streak 20/2,5 ; 30/3,0; Zone 1,5; Speed 1,15/<450ms; chain bonus 1,5×; decoy −50+bẻ streak, cap 2, từ 15s; phases 0–15/15–45/45–60; Attract 20s; claim reset "<50ms (P95 đo được)"). Chạy giao thức bot hợp nhất 4 cấp (100/300/450/600ms) × 10 seed = 40 run/config trên các config O (baseline) / A (Gemini-flatten) / B (GPT-cap) / C (chain variants) / D (decoy variants); mở rộng bot-playtest thêm mode chain-tap-delay + careless-decoy (+ reaction-jitter tùy chọn); đo Reset P95; test 30 người không hướng dẫn; lập docs còn thiếu (TOOLCHAIN, FAILURE_LOG, EVIDENCE_INDEX, prompts/, diffs/). Chi tiết: `docs/AI-SYNTHESIS-ROUND1.md` §6 + `docs/DECISION_LOG.md` (D020–D029 chờ đo, ngưỡng C1–C4). | Mọi D020–D029 đã chốt bằng số đo (không bằng ý kiến); `npm test` xanh sau mỗi thay đổi tuning; không claim điểm số nào chưa đo trong repo/video |
| **14–20/12** | **Phase 3 — Polish + playtest (thứ tự chốt 1/12, D034).** 1. Scouting report + personal progress (1,0d) → 2. Leaderboard screen (1,0d) → 3. Accessibility + core gameplay (1,0d) → 4. JUDGE-PATH-TEST.md + regression (0,75d) → 5. WebStorm inspection 0-error (0,5d) → 6. Gameplay GIF (0,5d) → 7. Attract polish (0,5d) → 8. Audio (0,25d) → 9. Mobile testing (0,5d) → **quay rough-cut video 110s (1,0d, storyboard GPT + 6 checkpoint Gemini; chỉ quay sau fix D030)**. Tổng 7,0d. Cắt khi thiếu giờ: audio extras → particles → attract elaborate → extra charts → mobile deep test → scoring experiments → Chain → Decoy. **Trước Phase 3: chạy lại protocol 40 run trên build hiện tại** (D035 — median config A cũ đo bằng speed 1,3, không phải số thật; C1 thật n=2 là 1,49, Fast/Medium 1,19) + áp fix D030 (sinh tuần tự, TTL node 1.800→1.400ms, deadline 2,6s, band 45–60%) + chạy C1-V2 (D031) + Wave 1 D028 (D032). | Rough cut < 3 phút (110s), game chạy mượt, không bug blocker; JUDGE-PATH-TEST pass gồm test offline reload (D036 — không claim offline cold-start khi chưa chứng minh) |
| **21–31/12** | **Phase 4 — Nhẹ (chồng lịch Arbiter 21/12 + HackTheFashion 1/1 + Codegeist 23/12).** Methodology write-up, AI showcase draft, tooling explanation, script video final. Chỉ sửa bug nhỏ. | Docs EN xong, script video chốt |
| **1–7/1** | **Phase 5 — Hoàn thiện.** Quay + edit video final, README/methodology/tooling polish, full test pass, deploy GitHub Pages + verify link từ trình duyệt sạch, kiểm tra license hiện ở About. | Video public YouTube < 3 phút, demo link sống, test xanh |
| **8–10/1** | **Phase 6 — Nộp.** Draft trên Devpost, checklist cuối (license, `.idea`/`.junie` đã commit, video public, demo link, methodology, tooling explanation), **SUBMIT trước hết ngày 10/1/2027 giờ VN**. | Submission đã nộp, có link submission |
| **11–12/1** | **Buffer.** Chỉ sửa nếu Devpost báo lỗi/thiếu. Đọc lại Rules lần cuối (§11.5). Không thêm feature. | — |
| **13/1 02:00 VN** | Deadline chính thức. | — |
| **27/1–3/2** | Judging. **8/2** công bố. | — |

**Checklist nộp bài (dùng ngày 8–10/1):**
- [ ] Repo public, LICENSE MIT hiện ở About section
- [ ] `.idea/` + `.junie/` đã commit (bằng chứng tool)
- [ ] Demo link GitHub Pages sống, mở từ trình duyệt ẩn danh
- [ ] Video YouTube public, < 3 phút, quay full loop end-to-end, không nhạc/trademark bên thứ ba
- [ ] Text description: features + JetBrains tools đã dùng + mỗi tool làm gì
- [ ] Methodology write-up + Tooling Explanation
- [ ] AI_SHOWCASE.md link cho bonus prize
- [ ] Category: 3 (Event Mini Game)
- [ ] Đọc lại Rules lần cuối, kiểm tra eligibility Việt Nam còn nguyên

---

## 7. TRẠNG THÁI

- 29/11/2026: Plan xong. Concept A (Sky Flick) đã chọn. Skeleton local
  tại `~/workspace/cloud9/` (game.js + tests + index/style/leaderboard +
  README/METHODOLOGY/AI_SHOWCASE + `.idea`/`.junie` + LICENSE).
  **Kiểm chứng skeleton: `npm test` 9/9 pass; `npm run check` sạch;
  headless Chrome render ra "SKY FLICK" + "Daily challenge" + `#field`;
  tất cả ID mà game.js cần đều có trong index.html.**
- **Phase 1 HOÀN THÀNH SỚM 30/11/2026 (lịch gốc 1–6/12), local
  only.** Core loop đầy đủ: game loop 60s 3 phase (onboarding /
  escalation / overdrive), HitScore (100 × zone × speed × streak),
  Precision Core (50%→30%), Slipstream Chain (1-2-3, deadline 3.2s,
  radius 34px, bonus 1.5×), Storm Decoy (−50, bẻ streak, từ 15s),
  Procedural Audio (Web Audio, lazy AudioContext), Attract Mode
  (20s idle), Dual-Screen Leaderboard (BroadcastChannel +
  localStorage, `npm run booth` port 4173), reset <1s (cancel rAF),
  Daily mode (seed UTC, streak ngày liên tiếp, top 8). `game.js`
  429 → 887 dòng; tests 9 → **18/18 pass**, `npm run check` sạch.
  **Headless Chrome QA run 3 (topology booth thật — 2 window đều
  visible): 11/11 pass** — cả 2 round kết thúc đúng giờ, lưu điểm,
  board cập nhật live 1 → 2 entry, 0 lỗi console. **Bot playtest
  3 cấp độ (30/11, cùng daily seed):** Fast 150ms = 111.592 điểm
  (140/140 hit, chain +22.183), Medium 400ms = 86.550 (139/140,
  +17.550), Slow 800ms = 16.363 (38/140, +2.788); sequence spawn
  giống hệt cả 3 lần (140 target, 23 chain, 14 decoy) — determinism
  đã kiểm trong trình duyệt thật. Ngưỡng 350ms tách fast/medium
  sạch; TTL (550–950ms) mới là ràng buộc thật của chain, không phải
  deadline 3.2s. **Giới hạn đã đo:** tab ẩn bị Chrome throttle
  timer — round có thể kẹt ở ~59s (probe v3 kẹt tới +80s, probe v4
  cùng kịch bản lại kết thúc bình thường — flake theo thiết kế
  Chrome); booth dùng 2 window visible nên không dính. Snapshot
  rollback: `~/workspace/cloud9-backups/phase1-2026-11-30/`.
  **Bài học BAI-HOC.md đã áp dụng:** định nghĩa số liệu khóa chặt
  (ghi trong README/METHODOLOGY), kiểm lại sau mỗi sửa (npm test +
  Chrome sau mỗi thay đổi), chỉ tính xong khi chạy thật trong trình
  duyệt, hằng số Gemini ghi rõ CHƯA KIỂM CHỨNG tới khi đo thật,
  leaderboard validate theo nội dung, rollback + log thay đổi,
  biết dừng + Plan B/C, không copy Frenzy. **Còn thiếu cho Phase 2:**
  tuning + đo theo tổng hợp hội tụ GPT+Gemini vòng 1 (30/11,
  `docs/AI-SYNTHESIS-ROUND1.md` + `docs/DECISION_LOG.md`): 19 quyết định đã
  chốt (D001–D019), 10 quyết định chờ đo (D020–D029) với ngưỡng C1–C4;
  chạy bot A/B 4 cấp × 10 seed trên các config O/A/B/C/D; mở rộng bot
  thêm mode chain-tap-delay + careless-decoy; human decoy-hit rate vẫn chưa
  đo được (bot tránh decoy hoàn hảo); đo Reset P95.
- **Phase 2 HOÀN THÀNH PHẦN ĐO + ÁP CONFIG 30/11/2026 (bắt đầu sớm tối
  30/11 vì Slapjam bị bỏ), local only — KHÔNG push, KHÔNG deploy.**
  Snapshot rollback: `~/workspace/cloud9-backups/phase2-start-2026-11-30/`.
  Code: tuning `let` + `applyConfig()`/`currentConfig()`/`nextChainEvery()`,
  hook `?seed=`/`?cfg=`, hitLog + chain stats, decoy cap/gate; tests
  18 → **23/23 pass** (G7–G11 mới), `npm run check` sạch.
  **Bot sweep (giao thức D015, headless Chrome, 1 Chrome/worker, window
  visible):** O/A/B 40 run mỗi config + 20 sweep Casual × 10 run + đo
  Reset P95 + kiểm chứng build đã áp — tổng ~350 run, 0 lỗi.
  Median (100/300/450/600ms): O **111.616 / 105.290 / 84.882 / 66.769**
  (C1 1,67 FAIL, C2 1,19 PASS, C3 2,91 PASS); A (Gemini-flatten)
  **86.967 / 82.376 / 66.001 / 49.513** (C1 1,76 FAIL, C2 1,21 PASS,
  C3 2,21 PASS); B (GPT-cap) **23.692 / 23.638 / 22.287 / 17.590**
  (C1 1,35 FAIL, C2 1,06 PASS, **C3 1,25 FAIL**). Reset P95 **32,3ms**
  (median 30,8ms, 20 lần) → claim "<50ms (P95 đo được)".
  **Quyết định D020–D027 (xem `docs/DECISION_LOG.md`):** D020 CHỐT tiers
  20/2,5 + 30/3,0; D021 GIỮ ZoneMult 1,5 (tỉ lệ core-hit 0,67–0,73 ở mọi
  config — ngưỡng viết sai chỉ tiêu, ZoneMult không đổi vị trí bấm);
  D022 CHỐT Speed 1,15/<450ms (chỉ 9,1% hit <350ms → chuyển 450ms, được
  35,3%); D023 KHÔNG CHỐT biến thể nào — chainRate 0–0,091 (band 40–55%),
  **TTL target (550–950ms) mới là ràng buộc, không phải deadline**;
  D024 GIỮ Core 50%→30% (36% chỉ nhích core-hit 0,726→0,700); D025 CHỐT
  giữ phạt −50 + bẻ streak, **cap 2 decoy** (c10: cap2 mất 5,7% trong
  band; pen200 chỉ 0,5% — quá yếu, loại); D026 LOẠI VĨNH VIỄN trần tổng
  2,0×; D027 claim reset "<50ms (P95 đo được)".
  **Config đã áp vào `game.js` defaults:** streak 20/2,5 + 30/3,0;
  speed 1,15/<450ms; decoy cap 2; còn lại giữ nguyên (Zone 1,5; chain
  3,2s/34px/1,5×/mỗi 3–4; Core 50%→30%; decoy −50+bẻ streak từ 15s).
  Kiểm chứng build đã áp (headless Chrome, 2 seed): plain 100/300/450/600
  = **79.437 / 78.995 / 66.932 / 53.276** (C2 1,10 PASS, C3 2,17 PASS,
  C1 1,49 FAIL như dự kiến); jitter 450ms median 57.523, 44,4% hit được
  speed bonus. **C1 FAIL ở cả O và A là cấu trúc** (mọi bot giữ streak
  tối đa cả ván; làm phẳng tiers nén Fast/Slow cùng tỉ lệ) + band C1 hiệu
  chuẩn trên spread 150/800ms của Phase 1 trong khi giao thức mới dùng
  100/600ms — chuyển sang vòng AI tiếp theo cùng D029, không tự sửa band.
  **Docs D012 xong:** `docs/prompts/` (P001–P006, ý định + link chat —
  nguyên văn chỉ trong lịch sử chat), `docs/diffs/` (2 diff),
  `docs/ai-log/corrections.md` (C-01–C-05), `docs/FAILURE_LOG.md`
  F-01 (tab ẩn throttle) / F-02 (bot chain-delay + TTL-bound) /
  F-03 (analyzer sai baseline). **Còn lại:** D028 test 30 người thật
  (cần người thật, không đo bằng bot); D029 chỉ quan sát; D023 cần đổi
  TTL chain target (vòng AI tiếp theo); C1 cần đổi thiết kế TTL/speed
  (vòng AI tiếp theo).
  403 "Resource not accessible by integration" — token GitHub App không
  có quyền tạo repository; repo đã tạo xong qua trình duyệt cloud github.com/new —
  https://github.com/bodiovn-sys/sky-flick, Public, trống (0 commit), branch main.
  **Push đang chờ duyệt:** 19 file đã chuẩn bị (đã kiểm UTF-8, repo kiểm lại vẫn
  trống) nhưng thẻ duyệt đẩy code hết hạn 09:20 trước khi user bấm — chưa có file
  nào lên GitHub; cần user duyệt lại hoặc bảo thử lại, rồi bật GitHub Pages
  (demo link https://bodiovn-sys.github.io/sky-flick/).
- **Cảnh báo cạnh tranh (mục 3b):** ít nhất 3 repo Category 3 cùng
  concept aim trainer đã public, trong đó "Frenzy" rất hoàn thiện.
  Mục tiêu thực tế: Runner-up ($2.000) + bonus ($1.000); Best ($6.000)
  vẫn cố hết sức. Điểm khác biệt phải giữ: daily seed + streak +
  scouting report (flick distance) + đơn giản tuyệt đối.
- Tiếp theo sau khi repo có: đăng ký Devpost lấy JetBrains codes →
  Phase 1 (1–6/12). **Chưa nộp gì lên Devpost. Chưa nhập thông tin
  thanh toán/ID/điện thoại. Chưa tạo tài khoản mới.**
- Ghi chú khác cho parent: user còn dặn riêng "Bên reddit có update
  file đk vá lỗi luôn" (file update + vá lỗi phía Reddit/Knot) — việc
  đó KHÔNG thuộc task Cloud9 này, cần route riêng.
