# educational-technology-final

科技教材教法｜期末報告網站

**教案主題：風中不落的球：探究流速與壓力**

用於課堂說課、教案展示、教學活動說明及互動式模擬器操作的期末報告網站。

## 目前進度

| 階段 | 狀態 |
|---|---|
| Phase 0｜專案規範、Git 環境、資料清單 | ✅ 完成 |
| Phase 1｜期中網站分析 | ✅ 完成 |
| Phase 2｜教案分析與內容編輯（分析、大綱、分鏡、刪減紀錄） | ✅ 完成（分鏡 v2 已確認） |
| Phase 3｜網站設計提案 | ✅ 已確認（B 方案配色、5 分鐘分鏡） |
| Phase 4｜網站開發 | 🟨 第一版完成，待使用者檢視 |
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
├── index.html            # 說課頁（說課／瀏覽兩種模式，6 個畫面）
├── resources.html        # 完整教案及教材（下載、全螢幕預覽、課綱對應）
├── _headers              # Cloudflare Pages 回應標頭
├── css/site.css          # 設計 token、版面、三段字級
├── js/content.js         # 所有網站文字的單一來源（改文字只改這裡）
├── js/app.js             # 畫面產生、導覽、鍵盤、對話框、模擬器整合
├── docs/                 # 規範、分析與分鏡文件
├── files/
│   ├── lesson-plan.pdf   # 完整教案（21 頁，含學習單）
│   └── plan/p-01…21.jpg  # 教案頁面預覽圖
├── vendor/               # jsPDF 2.5.1（模擬器匯出 PDF 用，本機託管）
└── sim/
    ├── levitation-lab.html  # 網站內嵌版模擬器（僅做整合調整，見 CHANGES.md）
    ├── CHANGES.md
    └── original/         # 使用者提供的模擬器原始檔（不修改）
```

## 開發方式

不需安裝套件或建置。在專案根目錄啟動任一靜態伺服器即可預覽（模擬器以 iframe 內嵌，需透過 http 開啟，不能直接雙擊檔案）：

```bash
python3 -m http.server 8000
```

開啟 `http://localhost:8000/`。

**操作方式**

| 功能 | 操作 |
|---|---|
| 上一頁／下一頁 | ← → 、PageUp／PageDown、下方箭頭按鈕 |
| 畫面內捲動（大字級時） | ↓ ↑，或點右下「下方還有內容」 |
| 第一頁／最後一頁 | Home／End |
| 全螢幕 | F 或「全螢幕」按鈕 |
| 字級 | 一般 100%｜說課 125%（預設）｜投影 150%，會記住上次選擇 |
| 模式 | 說課（一次一個畫面）／瀏覽（全部畫面連續捲動） |
| 模擬器 | 點第三節或上方「04 互動模擬器」；可重新設定、全螢幕、另開新頁，並可「返回說課位置」 |

**投影解析度測試結果（說課模式 125%）**：1920×1080、1280×720 六個畫面皆完整呈現、不需捲動；1024×768 部分畫面需少量捲動（右下會出現提示）。150% 在 1920×1080 完整呈現，較小解析度改為畫面內捲動，不縮小字級，也沒有水平捲動。

## 部署設定（Cloudflare Pages）

預計設定，待 Phase 5 確認：

| 項目 | 值 |
|---|---|
| Pages 專案名稱 | `educational-technology-final` |
| Production branch | `main` |
| Build command | （留空） |
| Build output directory | `/` |

本專案與期中報告完全獨立，不修改期中報告的 repository、分支、原始碼或 Cloudflare 部署設定。
