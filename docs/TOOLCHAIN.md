# TOOLCHAIN — Sky Flick (Cloud9 x JetBrains)

Công cụ đã dùng để build game này, và VÌ SAO chọn từng cái. Đây là một
phần của Tooling Explanation cho bài nộp (Rules §4) và của AI Workflow
Story (bonus $1.000).

## JetBrains tools (đủ điều kiện theo Rules §4)

| Tool | Dùng cho gì trong project này | Bằng chứng trong repo |
|---|---|---|
| **WebStorm** (IDE chính) | Edit toàn bộ code JS/HTML/CSS; inspections; test runner (`npm test`); debug game loop; refactor constants sang `let` + `applyConfig()` ở Phase 2 | `.idea/` (project files, inspections) |
| **Junie CLI** (`@jetbrains/junie`) | Agent viết test suite (G7–G11), viết sweep runner, draft docs; chạy ngoài IDE vì Junie IDE plugin đã retiring | `.junie/` (guidelines + plans) |
| **JetBrains Air** | Orchestrator: chạy các session agent song song (logic / leaderboard view / tests), review trước khi apply | `.junie/` + `docs/AI-SYNTHESIS-ROUND1.md` (kế hoạch các vòng hỏi) |

**KHÔNG dùng Rider** (dù Category 3 ghi "highly recommended"): Rider là
IDE .NET/Unity — game Unity cần download + install, tệ cho booth (cần mở
ngay trong browser, không cài đặt) và tệ cho giám khảo test. "Highly
recommended" là khuyến nghị, không phải điều kiện bắt buộc: Rules liệt kê
WebStorm rõ ràng trong danh sách tool đủ điều kiện, Stage One chỉ cần
"reasonably applies the required JetBrains tools". Game này dùng sâu 3
tool JetBrains (WebStorm + Junie + Air).

**KHÔNG dùng Junie IDE plugin:** plugin retiring — đã tắt trên IDE
2026.3, ngừng hoạt động ngày 3/12/2026 trên 2026.2. Build dùng Junie CLI
/ Air ngay từ đầu, không phụ thuộc plugin.

## Công cụ khác

| Tool | Dùng cho gì |
|---|---|
| Node.js 24 (test runner `node --test`) | Unit test pure logic (`tests/game.test.cjs`, `tests/audio.test.cjs`) — không cần framework |
| Google Chrome 158 headless + CDP | Bot playtest + sweep đo tuning trong trình duyệt thật (`tests/bot-sweep.mjs`, `tests/reset-p95.mjs`); launch flags: `--headless=new --disable-background-timer-throttling --disable-renderer-backgrounding` + **1 Chrome riêng mỗi worker** (xem `docs/FAILURE_LOG.md` F-01) |
| Python `http.server` | Static server local (`npm run booth`, port 4173) cho leaderboard 2 màn hình cùng máy |
| Git + GitHub | Repo public https://github.com/bodiovn-sys/sky-flick, branch main; GitHub Pages demo https://bodiovn-sys.github.io/sky-flick/ |

## Lệnh thường dùng

```bash
npm test            # unit test logic (23 test, gồm G1–G11)
npm run check       # node --check game.js + test files
npm run booth       # static server port 4173 (leaderboard 2 màn hình)
node tests/bot-sweep.mjs --config A --out tests/results/run-A.json
node tests/reset-p95.mjs
```

## Đóng băng toolchain

Toolchain đóng băng 48–72h trước hạn nộp (02:00 13/1/2027 giờ VN) —
không đổi IDE version, không đổi Chrome major, không đổi Node major
trong cửa sổ đó (D018).
