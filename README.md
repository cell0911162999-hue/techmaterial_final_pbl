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
| Phase 3｜網站設計提案 | ✅ 已確認（第一版；改版提案第 2 版見 `docs/phase3-2-redesign-proposal.md`） |
| Phase 4｜網站開發 | 🟨 單頁長捲動改版完成，待使用者檢視預覽後併入 main |
| Phase 5｜測試與部署 | ⏳ |

> 所有內容以正式教案（`files/lesson-plan.pdf`）為依據；教案沒有的資料保留位置並標示「待提供」。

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
├── index.html            # 單頁說課網站（9 個章節＋頁尾）
├── resources.html        # 舊網址，自動轉到 index.html#s9
├── css/site.css          # 設計 token、版面（字級隨螢幕等比例，1rem = 15–18px）
├── js/content.js         # 所有網站文字的單一來源（改文字只改這裡）
├── js/app.js             # 產生章節、導覽、教學活動分頁、模擬器控制、教案預覽
├── fonts/*.woff2         # 本機託管的子集字型（Noto Sans TC、Noto Serif TC、Fraunces，OFL）
├── tools/subset-fonts.py # 產生子集字型
├── docs/                 # 規範、分析、分鏡與改版提案
├── files/                # 完整教案 PDF、頁面預覽圖、worksheets/（4 份學習單，取自教案附錄）
├── vendor/               # jsPDF（模擬器匯出 PDF 用）
└── sim/                  # 網站內嵌版模擬器；original/ 為原始檔（不修改）
```

## 開發方式

不需建置。在專案根目錄啟動靜態伺服器預覽（模擬器以 iframe 內嵌，需透過 http 開啟）：

```bash
python3 -m http.server 8000
```

**章節**：1 課程定位｜2 課程架構｜3 教學理念｜4 先備與新概念｜5 學習目標｜6 教學活動｜7 實驗室｜8 評量方式｜9 教學附件；頁尾註明「科技領域教學演示專用」與組員名單。可用 `index.html#s1`～`#s9` 直接開到章節。

**字級**：隨螢幕等比例縮放（1rem = 15–18px），1280×720 到 1920×1080 每個章節都在一個畫面內完整呈現，教學活動五個分頁亦同。

**修改文字後**要重新產生字型子集，否則新增的字會以系統字型顯示：

```bash
python3 tools/subset-fonts.py <放 Google Fonts 原始字型檔的資料夾>
```

原始字型檔（`NotoSansTC[wght].ttf`、`NotoSerifTC[wght].ttf`、`Fraunces[SOFT,WONK,opsz,wght].ttf`、`Fraunces-Italic[SOFT,WONK,opsz,wght].ttf`）可從 github.com/google/fonts 的 `ofl/` 取得；需要 `pip install fonttools brotli`。

## 部署設定

目前以 GitHub Pages 從 `main` 分支發布：https://cell0911162999-hue.github.io/techmaterial_final_pbl/ 。以下為 Cloudflare Pages 的預計設定：

| 項目 | 值 |
|---|---|
| Pages 專案名稱 | `educational-technology-final` |
| Production branch | `main` |
| Build command | （留空） |
| Build output directory | `/` |

本專案與期中報告完全獨立，不修改期中報告的 repository、分支、原始碼或 Cloudflare 部署設定。
