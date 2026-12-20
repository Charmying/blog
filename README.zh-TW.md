# Blog

[English](./README.md) | **繁體中文**

Charmy's Lab 的原始碼：以 Next.js 16 與 React 19 打造的個人技術部落格，提供繁體中文與英文版本，以及淺色與深色主題。

---

## 🚀 快速開始

```bash
npm install
npm run dev
```

---

## ✨ 核心特色

### 技術亮點
- **Next.js 16+ App Router** — 採用 App Router 架構與 React Server Components
- **React Compiler** — 自動為元件做 memoization
- **MDX 內容系統** — 以檔案管理 MDX 文章，可嵌入 React 元件
- **多語言支援** — 繁體中文與英文的 i18n 實作
- **深色模式** — 可切換淺色與深色主題
- **語法高亮** — 以 highlight.js 標示程式碼語法
- **Mermaid 圖表** — 在文章中直接渲染流程圖與架構圖，並隨淺色或深色主題自動切換

### 使用者體驗
- **響應式設計** — 支援桌面、平板與行動裝置的版面
- **動畫** — 過場動畫與互動回饋
- **閱讀優化** — 針對長文閱讀優化的排版與字體系統
- **目錄** — 列出每篇文章的主要段落，寬螢幕顯示在內文旁，較小的螢幕收合在內文上方
- **搜尋** — 即時搜尋文章、面試題與標籤
- **閱讀時間** — 自動計算文章閱讀時間
- **延伸閱讀** — 每篇文章結尾最多列出三篇同系列或同標籤的文章
- **留言** — 以 GitHub Discussions 為後端的 Giscus 留言
- **RSS 訂閱** — 每種語言各一個 RSS 2.0 feed，頁尾有連結，每一頁都能自動探索
- **工具與設備頁** — `/uses` 頁面列出我使用的軟硬體，以及打造這個網站的技術
- **隱私權政策** — `/privacy` 頁面說明流量分析、cookie 與留言功能，連結在頁尾的版權旁
- **LeetCode** — `/leetcode` 頁面列出解過的題目，每一題都有自己的頁面，包含思路、程式碼、逐步推演與複雜度
- **面試題** — `/interview` 頁面整理簡短的回答和可能的追問，可以依主題和難易度篩選。點開題目時網址會跟著更新，方便分享
- **作品集** — 首頁的作品區塊，每個作品都有自己的頁面，介紹功能重點、技術決策與已知限制

---

## 🏗️ 架構特點

### Next.js 模式
- **App Router** — 以檔案系統定義路由與版面
- **Server Components** — 頁面預設以 React Server Components 渲染
- **Route Groups** — `(site)` 群組讓頁面共用同一個版面
- **Dynamic Routes** — 以 `[locale]` 區段處理語言路由
- **Metadata API** — SEO 友善的 metadata 管理

### 內容管理系統
- **檔案式 CMS** — 內容來源就是 MDX 檔案
- **Metadata 擷取** — 自動解析文章 metadata
- **多語言內容** — 每種語言各有一個文章目錄
- **標籤系統** — 標籤都來自同一份清單並依清單順序排列，文章上的標籤會連到篩選後的文章列表
- **閱讀時間計算** — 英文以字數、中文以字元分開計算，並加計程式碼區塊

---

## 📁 專案結構

```
blog/
├── docs/                                 # 專案文件
│   ├── STRUCTURE.md                      # 架構說明與設計決策
│   ├── DEPENDENCIES.md                   # 套件清單與選擇理由
│   ├── DEVELOPMENT.md                    # 開發環境與規範
│   └── SEO.md                            # SEO、AEO 與 GEO 實作
├── messages/                             # i18n 翻譯檔案
│   ├── en.json                           # 英文翻譯
│   └── zh-TW.json                        # 繁體中文翻譯
├── public/                               # 靜態資源
├── src/
│   ├── app/                              # Next.js App Router
│   │   ├── [locale]/                     # 動態語言路由
│   │   │   ├── (site)/                   # 網站主要頁面群組
│   │   │   │   ├── about/                # 關於頁面
│   │   │   │   ├── articles/             # 文章列表與詳情
│   │   │   │   ├── interview/            # 面試題頁面
│   │   │   │   ├── leetcode/             # LeetCode 列表與題目頁面
│   │   │   │   ├── privacy/              # 隱私權政策
│   │   │   │   ├── projects/[slug]/      # 作品頁面
│   │   │   │   ├── uses/                 # 工具與設備頁面
│   │   │   │   ├── layout.tsx            # 網站佈局
│   │   │   │   └── page.tsx              # 首頁
│   │   │   ├── feed.xml/                 # 其他語言的 RSS feed (/en/feed.xml)
│   │   │   └── layout.tsx                # 語言層級佈局
│   │   ├── feed.xml/                     # 預設語言的 RSS feed (/feed.xml)
│   │   ├── llms.txt/                     # 給 LLM 的 Markdown 索引
│   │   ├── og/projects/                  # 作品頁的分享預覽圖
│   │   ├── globals.css                   # 全域樣式與設計 token
│   │   ├── layout.tsx                    # 根佈局
│   │   ├── not-found.tsx                 # 404 頁面
│   │   └── root-document.tsx             # HTML 文件外殼 (全域樣式、主題 script、analytics)
│   ├── assets/                           # 隨網站打包的圖片
│   │   ├── images/                       # 文章圖片，由 /images 提供
│   │   └── projects/                     # 作品截圖，每種語言一個資料夾
│   ├── components/                       # React 元件
│   │   ├── article/                      # 文章相關元件
│   │   │   ├── article-preview-list.tsx  # 文章列表項目，用於首頁與延伸閱讀
│   │   │   ├── code-block.tsx            # 程式碼區塊
│   │   │   ├── comments.tsx              # 留言元件
│   │   │   ├── mdx-components.tsx        # MDX 自訂元件
│   │   │   ├── mermaid-chart.tsx         # Mermaid 圖表元件
│   │   │   └── table-of-contents.tsx     # 文章目錄
│   │   ├── layout/                       # 佈局元件
│   │   │   ├── main-nav.tsx              # 主導覽列
│   │   │   ├── mobile-menu.tsx           # 行動版選單
│   │   │   ├── search-modal.tsx          # 搜尋視窗
│   │   │   ├── site-footer.tsx           # 網站頁尾 (次要頁面、聯絡連結、RSS、版權、隱私權政策)
│   │   │   └── site-title.tsx            # 網站標題
│   │   ├── projects/                     # 作品相關元件
│   │   │   ├── project-card.tsx          # 首頁的作品卡片
│   │   │   └── project-screenshot.tsx    # 放在中性背景上的截圖
│   │   ├── back-arrow.tsx                # 返回連結的箭頭
│   │   ├── dropdown.tsx                  # 單選的下拉選單
│   │   ├── empty-state.tsx               # 清單沒有內容時的提示
│   │   ├── json-ld.tsx                   # JSON-LD 結構化資料
│   │   ├── labeled-list.tsx              # 標題與內容並排的列表
│   │   ├── locale-switcher.tsx           # 語言切換器
│   │   ├── page-hero.tsx                 # 頁面標題與副標
│   │   └── theme-toggle.tsx              # 主題切換器
│   ├── config/                           # 設定檔
│   │   ├── analytics.ts                  # Google Analytics 同意聲明模式的預設值
│   │   ├── profile.ts                    # 作者身分、名稱變體與聯絡方式
│   │   ├── site.ts                       # 網站設定 (頁首與頁尾導覽項目)
│   │   ├── tags.ts                       # 文章標籤與排列順序
│   │   └── theme.ts                      # 主題設定
│   ├── content/                          # 中英並列的型別化頁面內容
│   │   ├── privacy.ts                    # 隱私權政策內容
│   │   ├── projects.ts                   # 作品與作品頁內容
│   │   └── uses.ts                       # 工具與設備頁內容
│   ├── i18n/                             # 國際化設定
│   │   ├── navigation.ts                 # i18n 導覽工具
│   │   ├── request.ts                    # 請求層級 i18n
│   │   └── routing.ts                    # 路由與語言設定
│   ├── interview/                        # MDX 面試題
│   │   ├── en/                           # 英文面試題
│   │   └── zh-TW/                        # 繁體中文面試題
│   ├── leetcode/                         # MDX LeetCode 解題筆記
│   │   ├── en/                           # 英文解題筆記
│   │   └── zh-TW/                        # 繁體中文解題筆記
│   ├── lib/                              # 工具函式
│   │   ├── feed.ts                       # RSS feed 產生
│   │   ├── headings.ts                   # 收集文章標題，供目錄使用
│   │   ├── interview.ts                  # 面試題處理邏輯
│   │   ├── leetcode.ts                   # LeetCode 題目處理邏輯
│   │   ├── mdx-metadata.ts               # 讀取與移除 MDX 的 metadata
│   │   ├── posts.ts                      # 文章處理邏輯
│   │   ├── project-share-image.ts        # 作品分享預覽圖的尺寸與網址
│   │   ├── render-mdx.ts                 # 編譯文章、題目頁面與面試題的 MDX
│   │   └── schema.ts                     # JSON-LD 結構化資料圖
│   └── posts/                            # MDX 文章內容
│       ├── en/                           # 英文文章
│       └── zh-TW/                        # 繁體中文文章
├── .gitignore                            # Git 忽略清單
├── eslint.config.mjs                     # ESLint 設定
├── next.config.ts                        # Next.js 設定
├── package.json                          # 專案依賴與腳本
├── postcss.config.mjs                    # PostCSS 設定
├── tsconfig.json                         # TypeScript 設定
└── README.md
```

---

## 🎨 設計系統

### 語意化色彩系統
專案採用 CSS 變數驅動的語意化色彩系統，定義於 `src/app/globals.css`：

- **Surface Tokens** — 背景色階層 (background、card-bg、nav-bg)
- **Text Tokens** — 文字色階層 (foreground、secondary)
- **Interactive Tokens** — 互動元素 (accent、button-bg、button-hover)
- **Border Tokens** — 邊框與分隔線 (border、divider)
- **Shadow Tokens** — 陰影層級 (shadow-sm、shadow、shadow-lg)

### 主題實作
- **淺色與深色主題** — 支援淺色與深色兩種主題
- **無閃爍** — 頁面繪製前就套用已儲存的主題
- **記住偏好** — 以 localStorage 儲存使用者偏好
- **CSS Variables** — 所有主題值由 CSS 自訂屬性驅動

### 樣式架構
- **Tailwind CSS v4** — 採用 Tailwind v4 與 `@theme` 語法
- **Fluid Typography** — 使用 clamp() 實作響應式字體
- **Custom Breakpoints** — 自訂斷點系統 (xs、sm、md、lg、xl、2xl)
- **Design Tokens** — 統一的設計 token 管理

---

## 🌍 國際化 (i18n)

### 翻譯系統
- **next-intl** — 以 next-intl 實作 i18n
- **結構化翻譯鍵** — 依語意組織翻譯鍵
- **以網址區分語言** — 繁體中文在根路徑，英文在 `/en` 底下
- **預設語言** — 無法辨識的語言會改用繁體中文

### 翻譯資源
```
messages/
├── en.json       # 英文翻譯
└── zh-TW.json    # 繁體中文翻譯
```

### 翻譯鍵結構
翻譯鍵依頁面或功能分組：
- `Site.*` — 網站層級資訊 (標題、描述)
- `Nav.*` — 導覽項目
- `Footer.*` — 網站頁尾
- `HomePage.*` — 首頁內容
- `ArticlePreview.*` — 首頁與文章結尾的文章列表項目
- `AboutPage.*` — 關於頁面內容
- `ProjectPage.*` — 作品頁面
- `LeetCodePage.*` — LeetCode 頁面
- `InterviewPage.*` — 面試題頁面
- `UsesPage.*` — 工具與設備頁面
- `PrivacyPage.*` — 隱私權政策
- `NotFoundPage.*` — 404 頁面
- `ArticlesPage.*` — 文章頁面內容
- `Search.*` — 搜尋功能
- `CodeBlock.*` — 程式碼區塊

### 使用範例
```typescript
// 在 Server Component 中
import { getTranslations } from 'next-intl/server';
const t = await getTranslations('HomePage');

// 在 Client Component 中
import { useTranslations } from 'next-intl';
const t = useTranslations('Nav');
```

---

## 📝 內容管理

### MDX 文章結構
每篇文章都是一個 `.mdx` 檔案，包含 metadata 與內容：

```typescript
export const metadata = {
  title: "文章標題",
  date: "2026-03-01",
  excerpt: "文章摘要",
  tags: ["前端", "JavaScript"], // 從 src/config/tags.ts 挑 1 到 3 個
};

// 文章內容使用 MDX 語法
```

### 文章組織
```
src/posts/
├── en/                    # 英文文章
│   ├── article-1.mdx
│   └── article-2.mdx
└── zh-TW/                 # 繁體中文文章
    ├── article-1.mdx
    └── article-2.mdx
```

### 內容功能
- **自動擷取 Metadata** — 從 MDX 檔案解析 metadata
- **閱讀時間計算** — 英文以字數、中文以字元分開計算，並加計程式碼區塊
- **標籤檢查** — 標籤必須列在 `src/config/tags.ts`，打錯字會讓建置失敗
- **日期排序** — 文章自動依日期排序
- **語法高亮** — 程式碼區塊自動高亮
- **Mermaid 圖表渲染** — 在用戶端渲染圖表，並自動配合淺色或深色主題

---

## 🔧 開發流程

### 本機開發
```bash
# 安裝依賴
npm install

# 啟動開發伺服器
npm run dev

# 建置生產版本
npm run build

# 啟動生產伺服器
npm start

# 執行 ESLint
npm run lint
```

### 新增文章
1. 在 `src/posts/[locale]/` 建立新的 `.mdx` 檔案
2. 匯出文章 metadata，標籤從 `src/config/tags.ts` 挑 1 到 3 個，兩種語言用同樣的標籤
3. 撰寫 MDX 內容
4. 文章會自動出現在文章列表

### 新增 LeetCode 題目
1. 在兩種語言的 `src/leetcode/[locale]/` 建立 `[slug].mdx`，slug 與題目在 leetcode.com 的網址相同
2. 匯出 metadata：`number`、`title`、`difficulty` (`Easy`、`Medium` 或 `Hard`)、`topics`、`date` 與 `excerpt`
3. 列表、題目頁面、sitemap 和 `llms.txt` 都會自動更新

如果題目少了其中一種語言，或 metadata 有欄位缺少或格式不對，建置會失敗並指出是哪個檔案。

### 新增面試題
1. 在兩種語言的 `src/interview/[locale]/` 建立 `[slug].mdx`
2. 匯出 metadata：`question`、`topic` (`src/config/tags.ts` 裡的標籤)、`difficulty` (`Basic`、`Intermediate` 或 `Advanced`) 與 `order` (在同一個主題裡的順序)。實戰題加上 `isHandsOn: true`，有相關文章就在 `article` 填上文章的 slug
3. 撰寫回答，篇幅保持簡短，需要更多說明就寫成文章。每個追問都單獨寫成一行 `**追問：...**` (英文是 `**Follow-up: ...**`)，搜尋才找得到
4. 列表和篩選都會自動更新

`difficulty` 看的是要答好這題，至少得講到什麼：
- `Basic` — 是什麼、差在哪裡、什麼時候用
- `Intermediate` — 還要講為什麼會這樣，或什麼時候不該用
- `Advanced` — 要把幾個機制串起來，用來找出問題或做設計決策

如果一題建立在另一題之上，難易度不會比那一題低。

如果題目少了其中一種語言、metadata 有欄位缺少或格式不對，或 `article` 指向不存在的文章，建置會失敗並指出是哪個檔案。

### 更新工具與設備頁
編輯 `src/content/uses.ts`，每個分類列出項目名稱與中英文說明。

### 新增作品
1. 把 WebP 格式的截圖放進 `src/assets/projects/[slug]/[locale]/`，封面命名為 `cover.webp`
2. 在 `src/content/projects.ts` 新增一筆，並匯入兩種語言的截圖
3. 首頁區塊、作品頁面與分享預覽圖、sitemap 和 `llms.txt` 都會自動更新

### 新增翻譯
1. 在 `messages/[locale].json` 加入新的翻譯鍵
2. 在元件中使用 `useTranslations()` 或 `getTranslations()`
3. 頁面會自動顯示當前語言的翻譯

---

## 🎯 效能優化

### 建置優化
- **React Compiler** — 自動為 React 元件做 memoization
- **Tree Shaking** — 打包時移除未使用的程式碼
- **Code Splitting** — 路由層級的程式碼分割
- **Image Optimization** — 由 `next/image` 最佳化圖片

### 執行階段效能
- **Server Components** — 預設使用 Server Components，減少用戶端 JS
- **Static Generation** — 文章頁面在建置時產生
- **Font Optimization** — 只使用系統字體，不需下載網頁字型
- **原生 CSS** — 主題值使用 CSS 變數，沒有 CSS-in-JS 的執行階段成本

---

## 📱 響應式設計

### 斷點策略
```css
--breakpoint-xs: 30rem;         /* 480px */
--breakpoint-sm: 30.0625rem;    /* 481px */
--breakpoint-md: 48rem;         /* 768px */
--breakpoint-lg: 64rem;         /* 1024px */
--breakpoint-xl: 80rem;         /* 1280px */
--breakpoint-2xl: 100rem;       /* 1600px */
```

### 裝置支援
- **行動裝置** — 適合觸控的版面與行動版選單
- **平板支援** — 針對中等尺寸的螢幕調整版面
- **桌面體驗** — 完整功能的桌面介面
- **跨瀏覽器** — 支援主流瀏覽器的最新版本

---

## 📚 相關文件

### 專案文件
- [**架構說明**](./docs/STRUCTURE.zh-TW.md) — 資料夾結構與設計決策
- [**依賴清單**](./docs/DEPENDENCIES.zh-TW.md) — 套件說明與選擇理由
- [**開發指南**](./docs/DEVELOPMENT.zh-TW.md) — 環境設定與開發規範
- [**SEO 指南**](./docs/SEO.zh-TW.md) — SEO、AEO 與 GEO 實作

### 技術文件
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [next-intl Documentation](https://next-intl-docs.vercel.app)
- [Tailwind CSS v4](https://tailwindcss.com/docs)

---

## 📊 專案成熟度

**狀態：** 🟢 持續開發中

- ✅ 核心功能完整
- ✅ 多語言支援
- ✅ 響應式設計
- ✅ 深色模式
- ✅ MDX 內容系統
- ✅ 留言系統 (Giscus)
- 🚧 持續改進與新增功能
