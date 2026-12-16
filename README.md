# educational-technology-final

科技教材教法｜期末報告網站

**教案主題：風中不落的球：探究流速與壓力**

用於課堂說課、教案展示、教學活動說明及互動式模擬器操作的期末報告網站。

## 目前進度

| 階段 | 狀態 |
|---|---|
| Phase 0｜專案規範、Git 環境、資料清單 | ✅ 完成 |
| Phase 1｜期中網站分析 | ⏳ 等待期中網站 |
| Phase 2｜期末教案分析 | ⏳ 等待教案 |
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
| [`CLAUDE.md`](CLAUDE.md) | AI 協作開發須遵守的原則 |

## 專案架構

（待 Phase 1 分析期中網站技術架構後決定，原則上沿用期中網站架構、以靜態網站為優先。）

```
.
├── README.md
├── CLAUDE.md
├── .gitignore
└── docs/
    ├── PROJECT_GUIDELINES.md
    ├── MATERIALS_CHECKLIST.md
    └── OPEN_QUESTIONS.md
```

## 開發方式

（待技術架構確定後補充本機預覽與開發指令。）

## 部署設定（Cloudflare Pages）

預計設定，待 Phase 5 確認：

| 項目 | 值 |
|---|---|
| Pages 專案名稱 | `educational-technology-final` |
| Production branch | `main` |
| Build command | 待定（純靜態網站可留空） |
| Build output directory | 待定 |

本專案與期中報告完全獨立，不修改期中報告的 repository、分支、原始碼或 Cloudflare 部署設定。
