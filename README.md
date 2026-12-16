# educational-technology-final

科技教材教法｜期末報告網站

**教案主題：風中不落的球：探究流速與壓力**

用於課堂說課、教案展示、教學活動說明及互動式模擬器操作的期末報告網站。

## 目前進度

| 階段 | 狀態 |
|---|---|
| Phase 0｜專案規範、Git 環境、資料清單 | ✅ 完成 |
| Phase 1｜期中網站分析 | ✅ 完成 |
| Phase 2｜教案分析與內容編輯（分析、大綱、分鏡、刪減紀錄） | 🟨 初稿完成，待確認 |
| Phase 3｜網站設計提案 | ⏳ |
| Phase 4｜網站開發 | ⏳ |
| Phase 5｜測試與部署 | ⏳ |

> 目前尚未製作網站內容。所有教案內容將以正式教案為依據，不使用示範內容。

## 文件

| 文件 | 內容 |
|---|---|
| [`docs/PROJECT_GUIDELINES.md`](docs/PROJECT_GUIDELINES.md) | 專案規範：視覺設計、字級系統、資訊架構、模擬器整合、說課功能、內容原則、驗收標準 |
| [`docs/MATERIALS_CHECKLIST.md`](docs/MATERIALS_CHECKLIST.md) | 待提供資料清單與狀態 |
| [`docs/OPEN_QUESTIONS.md`](docs/OPEN_QUESTIONS.md) | 待確認事項 |
| [`docs/CONTENT_EDITING_GUIDELINES.md`](docs/CONTENT_EDITING_GUIDELINES.md) | 內容編輯規範：資訊分層、文字編輯、視覺化、重複資訊審查 |
| [`docs/phase1-midterm-analysis.md`](docs/phase1-midterm-analysis.md) | Phase 1：期中網站分析 |
| [`docs/phase2-1-lesson-analysis.md`](docs/phase2-1-lesson-analysis.md) | Phase 2-1：教案內容分析 |
| [`docs/phase2-2-site-outline.md`](docs/phase2-2-site-outline.md) | Phase 2-2：網站內容大綱 |
| [`docs/phase2-3-storyboard.md`](docs/phase2-3-storyboard.md) | Phase 2-3：簡報分鏡（5 分鐘版，可瀏覽版本：[`docs/storyboard.html`](docs/storyboard.html)） |
| [`docs/phase2-4-editing-log.md`](docs/phase2-4-editing-log.md) | Phase 2-4：資訊刪減紀錄與重複資訊審查 |
| [`CLAUDE.md`](CLAUDE.md) | AI 協作開發須遵守的原則 |

## 專案架構

沿用期中網站的做法：純靜態 HTML／CSS／JS，不使用框架與建置步驟（詳見 `docs/phase1-midterm-analysis.md` 第 7 節）。

```
.
├── README.md
├── CLAUDE.md
├── .gitignore
├── docs/                 # 規範、分析與分鏡文件
├── files/                # 可下載檔案（完整教案 PDF）
└── sim/
    └── original/         # 使用者提供的模擬器原始檔（不修改）
```

## 開發方式

（待技術架構確定後補充本機預覽與開發指令。）

## 部署設定（Cloudflare Pages）

預計設定，待 Phase 5 確認：

| 項目 | 值 |
|---|---|
| Pages 專案名稱 | `educational-technology-final` |
| Production branch | `main` |
| Build command | （留空） |
| Build output directory | `/` |

本專案與期中報告完全獨立，不修改期中報告的 repository、分支、原始碼或 Cloudflare 部署設定。
