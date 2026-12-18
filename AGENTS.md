# 北大選課資訊指南（NTPU Course Guide）— AGENTS.md

> **閱讀指引**：本文件為本 repository（`ntpu-course-guide`）的 AI 協作與開發規範，內容皆以**目前實際程式碼與資料現況**為準。任何 AI Agent 或開發者在修改、擴充課程資料、調整 UI 或重構程式前，**請先完整閱讀並遵守本文件**。

---

## 1. 專案目的與定位

- **專案名稱**：北大選課資訊指南（NTPU Course Guide）
- **專案架構**：純前端靜態網站（HTML5 + 原生 CSS3 + Vanilla JavaScript ES6+），**零後端、零資料庫伺服器、零打包工具鏈（無 Webpack / Vite / React / Vue）**，可直接部署於 **GitHub Pages**。
- **目前收錄資料**：
  - `courses.js`：共 **149 筆**官方課程資料（皆標記 `isDemo: false`、`verificationStatus: "官方資料"`）：
    - **115-1**（`115學年度第1學期`）：**75 筆**（企管系官方查詢結果）。
    - **115-2**（`115學年度第2學期`）：**74 筆**（115-2 官方查詢截圖；未提供欄位填 `null`，評分方式填 `"未公開"`）。
  - `reviews.js`：共 **24 筆**歷史學生修課心得（皆 `isOfficialSyllabus: false`，非 115 學年度官方課綱）：
    - **10 筆**：Dcard 臺北大學板公開文章（含真實 `sourceUrl`）。
    - **14 筆**：NTPU 選課大全 `no21.ntpu.org` 歷史截圖（`sourceUrl: null`）。
    - 目前與 `courses.js` 精確命中 **2 門課 × 2 學期**（`U1121` 朱紀仰《經濟學》、`U2109` 林定香《統計學》）。
  - `faculty.js`：共 **71 位**教師索引（含 115-1 / 115-2 開課紀錄 `offerings` 與對應評價索引 `relatedReviews`；不同字形不猜測合併，評價不跨課套用）。
- **核心功能**：
  1. 即時關鍵字搜尋（200ms debounce）與多條件交集（AND）篩選（含學期 `115-1` / `115-2`、系所、修別、學分、資料狀態）。
  2. 卡片式課程清單瀏覽與空狀態提示。
  3. 單筆課程詳細資訊彈窗（Modal），支援多筆歷史修課心得顯示與同教師其他開課紀錄。
  4. 手動匯入官方 CSV / JSON 課程資料（前端記憶體內暫存）。
- **非官方聲明**：本網站非國立臺北大學官方選課系統，不具加退選或登記功能；所有正式課程資訊與選課作業以學校教務處及官方課程查詢系統公告為準。

---

## 2. 網頁整體風格與 RWD 規範

- **視覺原則**：簡潔清爽、卡片式資訊呈現、高對比易讀、繁體中文（`zh-TW`）為主、桌機與手機體驗一致。
- **配色與設計變數（定義於 `style.css` `:root`）**：
  - **主色（北大深藍／活力藍）**：`--primary-900` `#0f2461` ～ `--primary-50` `#eff6ff`。
  - **背景與中性色**：`--bg-body: #f8fafc`、`--bg-surface: #ffffff`、`--bg-subtle: #f1f5f9`、`--text-primary: #0f172a`、`--text-secondary: #475569`、`--text-muted: #64748b`、`--border-light: #e2e8f0`。
  - **語意標籤色**：必修（藍）、選修（綠）、必選修依應修系級而異（靛藍 `.mixed`）、通識（琥珀）、未公開（中性灰 `.unknown`）、官方資料（翡翠綠）、有歷史心得（紫 `.has-review`）、待查證（橘 `.pending-check`）。
  - **圓角與陰影**：`--radius-sm` `6px`、`--radius-md` `10px`、`--radius-lg` `16px`、`--radius-full` `9999px`；陰影 `--shadow-xs` ～ `--shadow-xl`。
- **版面與 RWD 斷點（實際定義於 `style.css`）**：
  - `.container`：`max-width: 1200px; padding: 0 1.25rem;`，`body` 設 `overflow-x: hidden`。
  - **桌機（> 1024px）**：`.filter-grid` 為 **5 欄**（學期、系所、修別、學分、狀態）；`.course-grid` 為 `repeat(auto-fill, minmax(330px, 1fr))`。
  - **平板（`max-width: 1024px`）**：`.filter-grid` 改為 2 欄。
  - **手機（`max-width: 768px`）**：`.site-en` 隱藏；`.filter-grid`、`.course-grid`、`.modal-info-grid` 改單欄；`.modal-card` `max-height: 95vh`。
  - **小螢幕（`max-width: 480px`）**：隱藏 `.badge-unofficial` / `.badge-semester`；`.filter-header-bar` 與 `.review-source-action` 垂直堆疊；`.btn-reset` 滿版。

---

## 3. 頁面結構（以 `index.html` 現況為準）

1. **標頭導覽列 `<header class="site-header">`**（Logo、標題、匯入按鈕 `#openImportBtn`、`非官方平台`、`115-1 / 115-2 真實資料`）
2. **免責與公告橫幅 `<aside class="notice-banner">`**
3. **主視覺與即時搜尋區 `<section class="hero-section">`**（`#searchInput`、`#searchClearBtn`）
4. **條件篩選面板 `<section class="filter-panel">`**（五欄 AND 篩選：`#semesterSelect`、`#departmentSelect`、`#typeSelect`、`#creditsSelect`、`#statusSelect`、`#activeFilterBadge`、`#resetFiltersBtn`）
5. **結果統計列 `.results-meta-bar`**（`#matchedCount`、`#totalCount`、`#reviewCountBadge`）
6. **課程清單／卡片區 `<section class="course-list-section">`**（`#courseGrid` + `#emptyState`；卡片顯示學期、修別、官方資料、有歷史心得筆數、待查證徽章、學分、課名、系所與流水號、教師、時間）
7. **單筆課程詳情彈窗 `<div id="courseModal">`**（Modal 形式）：
   - `#modalDataNoteBox`（待查證警示，如 `U4062`）
   - `.modal-info-grid`（教師、學分、時間、開課學期、官方流水號 `#modalCourseCode`、授課語言 `#modalLanguage`、官方評分方式 `#modalGradingMethod`、選課人數／上限 `#modalEnrollmentItem` 有值時才顯示）
   - `#modalOfficialLinks`（`syllabusUrl` / `teacherUrl` 有值時才顯示）
   - `#modalDescription`（官方備註／簡介）
   - `.review-section`（提醒「非 115 學年度官方課綱，僅供參考」＋ `#reviewListContainer` 支援多筆卡片，顯示 `difficulty`、`recommendation` 含 `0/5`、`gradingInfo`、`teachingStyle`、`note`、`sourceUrl` 或純文字來源）
   - `#facultyOtherSection`（來自 `faculty.js`，顯示同教師其他已收錄開課紀錄，註明「評價不跨課套用」）
   - `.modal-source-box`（資料來源與可信度聲明）
8. **官方資料匯入彈窗 `<div id="importModal">`**（支援 JSON / CSV 貼上、範本填入、格式驗證）
9. **頁尾 `<footer class="site-footer">`**

---

## 4. 檔案命名、放置與載入順序

本專案採用**根目錄扁平結構**（無 `data/` 子目錄）：

```text
ntpu-course-guide/
├── AGENTS.md      # AI 開發與維護規範（本文件）
├── index.html     # 頁面骨架與所有 Modal 結構
├── style.css      # CSS 變數、元件樣式與 RWD 規則
├── reviews.js     # 歷史修課心得資料庫（TEACHER_REVIEWS_DATA）與三層比對函式
├── courses.js     # 官方課程資料庫（COURSES_DATA，115-1 + 115-2）
├── faculty.js     # 教師與跨學期開課索引（FACULTY_DATA）與輔助查詢函式
└── script.js      # 核心互動邏輯（IIFE）
```

- **GitHub Pages 相對路徑**：所有資源引用一律使用 `./` 相對路徑，嚴禁根目錄絕對路徑。
- **腳本載入順序**：`./reviews.js` → `./courses.js` → `./faculty.js` → `./script.js`。
- **檔名調整與否**：現有 7 個檔案皆符合小寫英文／連字號慣例，**無須更名**。

---

## 5. 資料結構與校對規範

### 5.1 課程資料庫 `courses.js`（`const COURSES_DATA = [...]`，149 筆）

| 欄位名稱 | 型別 | 說明 |
|---|---|---|
| `id` | `string` | **含學期的複合唯一鍵**（如 `"115-1-U1121"`、`"115-2-U1121"`），避免跨學期流水號撞號 |
| `courseCode` | `string` | 原始官方流水號（如 `"U1121"`、`"M5067"`） |
| `name` / `department` / `instructor` / `schedule` | `string` | 與官方系統／截圖完全一致 |
| `credits` | `number` | 整數數值（`1` / `2` / `3`） |
| `type` | `string \| null` | 修別（115-1：`"必修"` / `"選修"` / `"必選修依應修系級而異"`；115-2 截圖未提供填 `null`） |
| `description` | `string \| null` | 官方備註；未提供填 `null` |
| `semester` | `string` | `"115學年度第1學期"` / `"115學年度第2學期"` |
| `term` | `string` | 短學期代碼 `"115-1"` / `"115-2"`（`#semesterSelect` 篩選鍵） |
| `source` | `string` | 明確來源描述（區分 115-1 查詢結果與 115-2 截圖） |
| `verificationStatus` | `string` | `"官方資料"` |
| `isDemo` | `boolean` | 真實資料一律 `false` |
| `gradingMethod` | `string` | 官方評分方式；未公開一律填 `"未公開"` |
| `language` | `string \| null` | 授課語言 |
| `syllabusUrl` / `teacherUrl` / `capacity` / `enrolled` / `targetStudents` / `requirement` | `string \| null` | 官方系統欄位；截圖未提供填 `null` |
| `dataNote` | `string \| null` | 資料待查證備註（例如 `U4062` 亂碼字元註記） |
| `teacherReview` | `string \| null`（選填） | 若需手動指定 `reviews.js` ID 可加入 |

### 5.2 歷史修課心得 `reviews.js`（`const TEACHER_REVIEWS_DATA = [...]`，24 筆）

保留原有 14 欄位並擴充結構化欄位：
- `courseSerial`（`string | null`）：流水號（如 `"U1236"`、`"U1104"`、`"N3078"`、`"U1121"`）。
- `term`（`string`）：學期標註（同步寫入 `reviewSemester`）。
- `difficulty` / `recommendation`（`number | null`）：難度／推薦評分（**`0` 為有效數值，不得與 `null` 混淆**）。
- `gradingInfo`（`string`）：歷史評分文字（同步寫入 `gradingExam`）。
- `isOfficialSyllabus`（`boolean`）：一律 `false`。
- `sourceUrl`（`string | null`）：Dcard 保留真實連結；`no21.ntpu.org` 截圖填 `null`（僅顯示來源文字）。
- `note`（`string | null`）：截圖裁切、異字紀錄或不可跨課合併說明。

**三層正規化比對 `findTeacherReviews(course)`（回傳陣列）**：
1. 明確指定 `reviewId`。
2. `course.courseCode === review.courseSerial` **且**（正規化教師姓名命中 **或** 正規化課名相同）— 防止跨年流水號撞號誤配。
3. 正規化課名相同 **且** 正規化教師姓名命中（支援合授教師拆分、統一全半形標點與空白、去除職稱與括號）。
- **嚴禁僅依「教師姓名」跨課程配對。**

### 5.3 教師索引 `faculty.js`（`const FACULTY_DATA = [...]`，71 位）
- 每筆包含：`name`、`departments`、`offerings`（含 `courseId`、`courseCode`、`term`、`courseName`、`credits`、`language`、`schedule`、`gradingMethod`、`coTaught`、`coInstructors`）、`relatedReviews`（含 `reviewId`、`courseName`、`courseSerial`、`term`、`sourcePlatform`）、`dataNote`。
- 合授課程拆分為個別教師紀錄；**開課紀錄與評價索引明確分離，不跨課套用評價**。

---

## 6. 修改與新增規則

1. **嚴禁虛構資料**：未公開／截圖未提供欄位一律填 `null` 或 `"未公開"`；不得編造教師、課名、學分、時段、連結或心得。
2. **維持純前端模組化**：禁止將課程或心得寫死在 `script.js`，禁止引入需打包工具鏈或後端 API。
3. **保護既有邏輯與安全性**：
   - 保留 `applyFilters()` 對「關鍵字、學期、系所、修別、學分、狀態」六項條件的交集（AND）邏輯。
   - 保留 `isDemo !== true` 防護過濾與 `escapeHtml()`（含 `null` / `undefined` 防護）。
   - 外部連結須帶 `target="_blank" rel="noopener noreferrer"`；`sourceUrl` 為 `null` 時不可產生空連結 `href="#"`。
4. **每次修改後的標準回報格式**：列出受影響檔案清單、資料／篩選相容性說明、驗證方式與結果（若無法在瀏覽器執行須明說）。

---

## 7. 已知待查證事項

1. **`U4062` 供應鏈管理（115-1）**：原檔教師姓名含亂碼字元 `吳成`（`U+FFFD`），維持原樣並已於卡片與 Modal 標註「待查證」。
2. **疑似異字未合併（依確認各自保留）**：
   - `U1164` 會計學：115-1「曾家璿」 vs 115-2「曾家臻」。
   - `U2374` 統計學：115-1「謝璦如」 vs 115-2「謝瓊如」。
   - 詹佳縈（115-1 `U2115` 財務管理） vs 詹佳榮（115-2 `M6645` / `U3776` 衍生性金融商品）。
3. **評價截圖原字與裁切紀錄**：
   - 「王嵐琪」110 學年《總體經濟學》評價已統一為「王嵐琪」，`note` 保留截圖原字「王胤琪」紀錄。
   - 「徐芳霞」、「羅至美」、「劉佳昊」評分尾端或下學期截圖不完整，已於 `note` 註記。
   - 「陳孝琪」Dcard《經濟學原理》與 no21《經濟學》課名不同，分開保留未合併。
4. **匯入 Modal 限制**：`parseCsvCourses()` 採簡易 `split(',')`，匯入資料僅暫存於記憶體（重整遺失）；正式資料擴充請直接寫入 `courses.js`。
5. **殘留 CSS 變數**：`style.css` 仍保留 `--tag-demo-*` 變數。

---

## 8. 驗證清單

- [ ] `courses.js`（149 筆、唯一 `id` 149 筆、`credits` 為整數、`isDemo === false`）、`reviews.js`（24 筆、`0/5` 為數字 `0`、`no21` `sourceUrl === null`）、`faculty.js`（71 位）皆為合法 JS 且欄位型別正確。
- [ ] 配對測試：`U1121`（115-1 / 115-2 朱紀仰）與 `U2109`（115-1 / 115-2 林定香）正確命中；`115-2-U2297`（王嵐琪／貨幣銀行學）**不會**誤配到《總體經濟學》評價。
- [ ] 瀏覽器載入無 Console 錯誤、無 404，六項篩選條件交集正常，Modal 與 RWD（桌機／平板／手機）無橫向溢出。
- [ ] 全站資源維持 `./` 相對路徑，GitHub Pages 部署相容。
