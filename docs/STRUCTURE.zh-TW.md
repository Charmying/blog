# 專案架構說明

[English](./STRUCTURE.md) | **繁體中文**

本文件說明專案的資料夾結構、命名規則，以及背後的設計決策。

---

## 目錄

- [整體架構](#整體架構)
- [核心目錄說明](#核心目錄說明)
- [設計決策](#設計決策)
- [命名規則](#命名規則)
- [檔案組織原則](#檔案組織原則)

---

## 整體架構

```
blog/
├── docs/                  # 專案文件
├── messages/              # i18n 翻譯檔案
├── public/                # 靜態資源
├── src/                   # 原始碼
│   ├── app/               # Next.js App Router
│   ├── assets/            # 隨網站打包的圖片
│   ├── components/        # React 元件
│   ├── config/            # 設定檔
│   ├── content/           # 型別化的頁面內容
│   ├── i18n/              # 國際化設定
│   ├── interview/         # MDX 面試題
│   ├── leetcode/          # MDX LeetCode 解題筆記
│   ├── lib/               # 工具函式
│   └── posts/             # MDX 文章內容
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

---

## 核心目錄說明

### `/docs` — 專案文件

**職責：** 記錄專案的架構、依賴與開發規範

**內容：**
- `STRUCTURE.md` — 架構說明與設計決策
- `DEPENDENCIES.md` — 套件清單與選擇理由
- `DEVELOPMENT.md` — 開發環境與規範
- `SEO.md` — SEO、AEO 與 GEO 實作

**為什麼這樣設計：**
- 將文件與程式碼分離，保持 README 簡潔
- 遵循「README 是入口，docs 是細節」的原則
- 讓新加入的開發者能快速上手

---

### `/messages` — i18n 翻譯檔案

**職責：** 存放所有語言的翻譯資源

**結構：**
```
messages/
├── en.json       # 英文翻譯
└── zh-TW.json    # 繁體中文翻譯
```

**為什麼這樣設計：**
- 放在根目錄是 next-intl 的慣例
- JSON 容易編輯，也方便在版本控制中比對差異
- 每種語言一個檔案，新增語言很容易

**翻譯鍵組織：**
```json
{
  "Site": { ... },           // 網站層級
  "Nav": { ... },            // 導覽
  "HomePage": { ... },       // 首頁
  "ArticlePreview": { ... }, // 文章列表項目
  "AboutPage": { ... },      // 關於頁面
  "ProjectPage": { ... },    // 作品頁面
  "LeetCodePage": { ... },   // LeetCode 頁面
  "InterviewPage": { ... },  // 面試題頁面
  "UsesPage": { ... },       // 工具與設備頁面
  "PrivacyPage": { ... },    // 隱私權政策
  "NotFoundPage": { ... },   // 404 頁面
  "ArticlesPage": { ... }    // 文章頁面
}
```

---

### `/public` — 靜態資源

**職責：** 存放不需要處理的靜態檔案

**內容：**
- 圖片 (頭像、圖示等)
- favicon
- 其他靜態檔案

**為什麼這樣設計：**
- Next.js 會直接提供 `/public` 下的檔案
- 不經過打包工具處理，適合不需最佳化的檔案
- 可直接透過 `/filename` 存取

---

### `/src/app` — Next.js App Router

**職責：** 定義應用程式的路由、佈局與頁面

**結構：**
```
app/
├── [locale]/                       # 動態語言路由
│   ├── (site)/                     # 路由群組：網站主要頁面
│   │   ├── about/                  # 關於頁面
│   │   │   └── page.tsx
│   │   ├── articles/               # 文章相關頁面
│   │   │   ├── [slug]/             # 動態文章路由
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx            # 文章列表
│   │   ├── interview/              # 面試題頁面
│   │   │   ├── page.tsx
│   │   │   └── question-list.tsx   # 主題篩選與可展開的回答
│   │   ├── leetcode/               # LeetCode 頁面
│   │   │   ├── [slug]/             # 題目頁面
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx            # 題目列表
│   │   ├── privacy/                # 隱私權政策
│   │   │   └── page.tsx
│   │   ├── projects/               # 作品頁面
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── uses/                   # 工具與設備頁面
│   │   │   └── page.tsx
│   │   ├── layout.tsx              # 網站佈局 (導覽列等)
│   │   └── page.tsx                # 首頁
│   ├── feed.xml/                   # 其他語言的 RSS feed (/en/feed.xml)
│   │   └── route.ts
│   └── layout.tsx                  # 語言層級佈局 (HTML、metadata、i18n provider)
├── feed.xml/                       # 預設語言的 RSS feed (/feed.xml)
│   └── route.ts
├── llms.txt/                       # 給 LLM 的 Markdown 索引
│   └── route.ts
├── og/projects/                    # 作品分享預覽圖 (/og/projects/en/<slug>.jpg)
│   └── [locale]/[image]/route.ts
├── globals.css                     # 全域樣式
├── layout.tsx                      # 根佈局 (全站 metadata)
├── not-found.tsx                   # 404 頁面
└── root-document.tsx               # HTML 文件外殼 (全域樣式、主題 script、analytics)
```

**為什麼這樣設計：**

1. **`[locale]` 動態路由**
    - 支援多語言路徑 (`/`、`/en`)
    - 使用 `localePrefix: "as-needed"`，預設語言的網址沒有前綴

2. **`(site)` 路由群組**
    - 括號讓群組名稱不會出現在網址中
    - 把相關頁面放在一起
    - 共用同一個 layout (導覽列、頁尾等)

3. **巢狀 layout**
    - 根 layout：全站 metadata (icons、manifest、robots)
    - 語言 layout：HTML 結構、metadata、主題 script、i18n provider
    - 網站 layout：導覽列、頁尾

4. **檔案命名**
    - `page.tsx` — 頁面元件
    - `layout.tsx` — 佈局元件
    - `not-found.tsx` — 404 頁面
    - `loading.tsx` / `error.tsx` — 載入與錯誤狀態 (選用)

---

### `/src/components` — React 元件

**職責：** 存放可重用的 React 元件

**結構：**
```
components/
├── article/                        # 文章相關元件
│   ├── article-preview-list.tsx    # 文章列表項目，用於首頁與延伸閱讀
│   ├── code-block.tsx              # 程式碼區塊
│   ├── mdx-components.tsx          # MDX 自訂元件
│   ├── mermaid-chart.tsx           # Mermaid 圖表元件
│   └── table-of-contents.tsx       # 文章目錄
├── layout/                         # 佈局元件
│   ├── main-nav.tsx                # 主導覽列
│   ├── mobile-menu.tsx             # 行動版選單
│   ├── mobile-menu-context.tsx     # 選單狀態管理
│   ├── search-modal.tsx            # 搜尋視窗
│   ├── site-footer.tsx             # 網站頁尾 (次要頁面、聯絡連結、RSS、版權、隱私權政策)
│   └── site-title.tsx              # 網站標題
├── projects/                       # 作品相關元件
│   ├── project-card.tsx            # 首頁的作品卡片
│   └── project-screenshot.tsx      # 放在中性背景上的截圖
├── back-arrow.tsx                  # 返回連結的箭頭
├── dropdown.tsx                    # 單選的下拉選單
├── empty-state.tsx                 # 清單沒有內容時的提示
├── json-ld.tsx                     # JSON-LD 結構化資料
├── labeled-list.tsx                # 標題與內容並排的列表
├── locale-switcher.tsx             # 語言切換器
├── page-hero.tsx                   # 頁面標題與副標
└── theme-toggle.tsx                # 主題切換器
```

**為什麼這樣設計：**

1. **按功能分類**
    - `article/` — 文章展示
    - `layout/` — 頁面佈局
    - `projects/` — 作品展示
    - 根層級 — 獨立功能元件

2. **命名規則**
    - 使用 kebab-case，與 Next.js 的路由檔案一致
    - 檔名對應元件名稱 (`theme-toggle.tsx` → `ThemeToggle`)

3. **元件職責**
    - 每個元件只負責一個明確的功能
    - 避免過度抽象或過度具體
    - 優先使用 Server Component，需要互動時才用 Client Component

---

### `/src/config` — 設定檔

**職責：** 集中管理應用程式設定

**結構：**
```
config/
├── analytics.ts      # Google Analytics 同意聲明模式的預設值
├── profile.ts        # 作者身分、名稱變體與聯絡方式
├── site.ts           # 網站設定 (頁首與頁尾導覽項目)
├── tags.ts           # 文章標籤與排列順序
└── theme.ts          # 主題設定 (storage key、預設主題)
```

**為什麼這樣設計：**
- 將設定與邏輯分離
- 方便修改與維護
- 設定具備型別安全

**範例：**
```typescript
// site.ts
export const siteConfig = {
  navItems: [
    { href: "/", labelKey: "home" },
    { href: "/about", labelKey: "about" },
    { href: "/articles", labelKey: "articles" },
  ],
  footerNavItems: [
    { href: "/leetcode", labelKey: "leetcode" },
    { href: "/interview", labelKey: "interview" },
    { href: "/uses", labelKey: "uses" },
  ],
} as const;
```

---

### `/src/content` — 頁面內容

**職責：** 存放文章以外的頁面內容

**結構：**
```
content/
├── privacy.ts        # 隱私權政策的各個段落
├── projects.ts       # 作品的文字、截圖與連結
└── uses.ts           # 工具與設備頁的分類與項目
```

**為什麼這樣設計：**
- 內容與頁面元件分開，更新內容不必改動元件
- 中英文以 `Localized` 值並排，漏掉翻譯就無法通過型別檢查
- 結構化的短資料用有型別的模組管理，比 MDX 合適
- 截圖以無損 WebP 從 `src/assets/projects` 靜態匯入，Next.js 能取得圖片尺寸並產生模糊預覽
- 每個作品的 `cover.webp` 同時也是分享預覽圖的來源

---

### `/src/i18n` — 國際化設定

**職責：** 管理 i18n 相關的設定與工具

**結構：**
```
i18n/
├── navigation.ts     # i18n 導覽工具 (Link、redirect 等)
├── request.ts        # 請求層級 i18n 設定
└── routing.ts        # 路由與語言設定
```

**為什麼這樣設計：**
- 依照 next-intl 文件建議的結構
- 集中管理語言設定
- 提供型別安全的導覽工具

**核心設定：**
```typescript
// routing.ts
export const routing = defineRouting({
  locales: ["zh-TW", "en"],
  defaultLocale: "zh-TW",
  localePrefix: "as-needed",
  localeDetection: false,
  localeCookie: false,
  alternateLinks: false,
});
```

`routing.ts` 也匯出 `Localized<T>` (`Record<Locale, T>`)，讓同一段內容的兩種語言並排在一起。

---

### `/src/interview` — MDX 面試題

**職責：** 存放面試題與回答

**結構：**
```
interview/
├── en/                   # 英文面試題
│   └── closure.mdx
└── zh-TW/                # 繁體中文面試題
    └── closure.mdx
```

**為什麼這樣設計：**
- 檔名就是題目在頁面上的錨點，同一個題目連結在兩種語言都能用
- 與 `src/posts` 分開，簡短的回答不會出現在文章列表、首頁與 RSS，搜尋時也會自成一組
- 與文章使用相同的 MDX 設定 (`render-mdx.ts`)
- `interview.ts` 讀取時會檢查每個檔案，題目少了其中一種語言或 metadata 打錯時，建置會直接失敗，不會帶著錯誤上線

**面試題結構：**
```typescript
export const metadata = {
  question: "什麼是閉包？",
  topic: "JavaScript", // 從 src/config/tags.ts 挑一個標籤
  difficulty: "Intermediate", // "Basic"、"Intermediate" 或 "Advanced"
  order: 1, // 在同一個主題裡的順序
  isHandsOn: true, // 選填，標示實戰題
  article: "javascript-closure", // 選填，相關文章的 slug
};

// MDX 格式的回答
```

---

### `/src/leetcode` — MDX LeetCode 解題筆記

**職責：** 存放 LeetCode 題目的解題筆記

**結構：**
```
leetcode/
├── en/                   # 英文解題筆記
│   └── two-sum.mdx
└── zh-TW/                # 繁體中文解題筆記
    └── two-sum.mdx
```

**為什麼這樣設計：**
- 檔名就是題目在 leetcode.com 的 slug，題目連結不需要另外填寫
- 與 `src/posts` 分開，篇幅較短的解題筆記不會出現在文章列表、首頁、搜尋與 RSS
- 與文章使用相同的 MDX 設定 (`render-mdx.ts`)
- `leetcode.ts` 讀取時會檢查每個檔案，題目少了其中一種語言或 metadata 打錯時，建置會直接失敗，不會帶著錯誤上線

**題目結構：**
```typescript
export const metadata = {
  number: 1,
  title: "Two Sum",
  difficulty: "Easy", // "Easy"、"Medium" 或 "Hard"
  topics: ["陣列", "雜湊表"],
  date: "2026-12-12",
  excerpt: "題目摘要",
};

// MDX 內容
```

---

### `/src/lib` — 工具函式

**職責：** 存放純函式與工具邏輯

**結構：**
```
lib/
├── feed.ts                 # RSS feed 產生
├── headings.ts             # 收集文章標題，供目錄使用
├── interview.ts            # 面試題處理邏輯
├── leetcode.ts             # LeetCode 題目處理邏輯
├── mdx-metadata.ts         # 讀取與移除 MDX 的 metadata
├── posts.ts                # 文章處理邏輯
├── project-share-image.ts  # 作品分享預覽圖的尺寸與網址
├── render-mdx.ts           # 編譯文章、題目頁面與面試題的 MDX
└── schema.ts               # JSON-LD 結構化資料圖
```

**為什麼這樣設計：**
- 將業務邏輯與 UI 分離
- 方便測試與重用
- 保持元件簡潔

**posts.ts 職責：**
- 讀取 MDX 檔案
- 解析 metadata
- 計算閱讀時間
- 依 `config/tags.ts` 檢查標籤，並列出使用中的標籤
- 排序與過濾
- 挑選延伸閱讀的文章

---

### `/src/posts` — MDX 文章內容

**職責：** 存放所有部落格文章

**結構：**
```
posts/
├── en/                   # 英文文章
│   ├── article-1.mdx
│   └── article-2.mdx
└── zh-TW/                # 繁體中文文章
    ├── article-1.mdx
    └── article-2.mdx
```

**為什麼這樣設計：**

1. **按語言分離**
    - 每種語言都有自己的文章目錄
    - 方便管理不同語言的內容
    - 支援只有特定語言版本的文章

2. **檔案即路由**
    - 檔名就是文章的 slug
    - `article-1.mdx` → `/articles/article-1`

3. **MDX 格式**
    - 支援 Markdown 語法
    - 可嵌入 React 元件
    - 靈活的內容創作

**文章結構：**
```typescript
export const metadata = {
  title: "文章標題",
  date: "2026-03-01",
  excerpt: "文章摘要",
  tags: ["前端", "JavaScript"], // 從 src/config/tags.ts 挑 1 到 3 個
};

// MDX 內容
```

---

## 設計決策

### 1. 為什麼使用 App Router？

**決策：** 採用 Next.js 的 App Router

**理由：**
- 更好的效能 (Server Components)
- 更直觀的路由與佈局系統
- 更好的 SEO 支援
- Next.js 未來發展的方向

**權衡：**
- 學習曲線較陡
- 部分舊套件仍以 Pages Router 為前提
- 但長期收益大於短期成本

---

### 2. 為什麼使用檔案式 CMS？

**決策：** 使用 MDX 檔案作為內容來源，而非資料庫

**理由：**
- 簡單：無需架設資料庫
- 版本控制：內容與程式碼一起管理
- 效能：頁面靜態生成，不需查詢資料庫
- 靈活：MDX 可嵌入 React 元件

**適用情境：**
- 個人部落格
- 文章更新頻率不高
- 內容由開發者管理

**不適用情境：**
- 需要非技術人員編輯
- 內容更新頻繁
- 需要複雜的內容管理功能

---

### 3. 為什麼使用 CSS 變數？

**決策：** 使用原生 CSS 變數實作主題系統

**理由：**
- 無 runtime overhead
- 瀏覽器原生支援
- 易於維護與擴充
- 主題可即時切換

**替代方案：**
- CSS-in-JS (styled-components, emotion)
     - 缺點：有 runtime overhead，也會增加 bundle size
- Tailwind 的 dark mode
    - 缺點：每個顏色都要加 `dark:` 變體，class 也不夠語意化

---

### 4. 為什麼使用 next-intl？

**決策：** 使用 next-intl 而非 next-i18next

**理由：**
- 專為 App Router 設計
- 更好的 TypeScript 支援
- 更簡潔的 API
- 更好的效能 (Server Components)

**核心功能：**
- 路由層級的語言切換
- Server/Client Component 都支援
- 型別安全的翻譯鍵

---

## 命名規則

### 檔案命名

**規則：** 使用 kebab-case

```
✅ theme-toggle.tsx
✅ main-nav.tsx
✅ search-modal.tsx

❌ ThemeToggle.tsx
❌ mainNav.tsx
❌ SearchModal.tsx
```

**理由：**
- 與網址和 npm 套件名稱的風格一致
- 與路由檔案一致
- 避免不同檔案系統的大小寫問題

---

### 元件命名

**規則：** 使用 PascalCase

```typescript
✅ export function ThemeToggle() { ... }
✅ export function MainNav() { ... }

❌ export function themeToggle() { ... }
❌ export function main_nav() { ... }
```

---

### 變數與函式命名

**規則：** 使用 camelCase

```typescript
✅ const siteConfig = { ... }
✅ function getAllPosts() { ... }

❌ const SiteConfig = { ... }
❌ function GetAllPosts() { ... }
```

---

### 型別命名

**規則：** 使用 PascalCase

```typescript
✅ type PostMetadata = { ... }
✅ interface NavItem { ... }

❌ type postMetadata = { ... }
❌ interface nav_item { ... }
```

---

### 常數命名

**規則：** 使用 UPPER_SNAKE_CASE

```typescript
✅ const THEME_STORAGE_KEY = "blog-theme"
✅ const THEME_DEFAULT = "dark"

❌ const themeStorageKey = "blog-theme"
❌ const ThemeDefault = "dark"
```

---

## 檔案組織原則

### 1. 就近原則

**原則：** 檔案盡量放在使用它的地方附近

**範例：**
```
✅ components/article/code-block.tsx  # 只在文章中使用
✅ components/theme-toggle.tsx        # 多處使用，放根層級

❌ components/code-block.tsx          # 應該放在 article/ 下
```

---

### 2. 單一職責

**原則：** 每個檔案只負責一件事

**範例：**
```typescript
✅ posts.ts  # 只處理文章邏輯
✅ theme.ts  # 只處理主題設定

❌ utils.ts  # 太籠統，職責不明確
```

---

### 3. 避免過度抽象

**原則：** 不要為了抽象而抽象

**何時抽象：**
- 邏輯在 3 個以上地方重複
- 邏輯複雜且獨立
- 需要單獨測試

**何時不抽象：**
- 只用一次的邏輯
- 非常簡單的邏輯
- 抽象會降低可讀性

---

### 4. 明確的依賴關係

**原則：** 依賴關係只能單向

**依賴層級：**
```
app/ (頁面)
    ↓
components/ (元件)
    ↓
lib/ (工具)
    ↓
config/ · content/ (設定與內容)
```

**禁止：**
- config 依賴 components
- lib 依賴 app
- 循環相依

---

## 未來擴充考量

### 可能的新增目錄

```
src/
├── hooks/        # 自訂 React Hooks
├── utils/        # 通用工具函式
├── styles/       # 共用樣式檔案
├── constants/    # 常數定義
├── types/        # 共用的 TypeScript 型別
└── api/          # API 相關邏輯
```

### 何時新增目錄

**hooks/**
- 當有 3 個以上自訂 hooks
- 當 hooks 邏輯複雜且可重用

**utils/**
- 當有與業務邏輯無關的通用工具函式
- 例如：日期格式化、字串處理

**styles/**
- 當有共用的 CSS 模組
- 當需要更複雜的樣式組織

**constants/**
- 當有大量的常數定義
- 當常數需要依類別分組管理

**types/**
- 當許多檔案共用相同的型別

**api/**
- 當需要串接後端 API
- 當 API 邏輯變得複雜

---

## 總結

### 核心原則

1. **清晰 > 完整**
    - 結構應該一目了然
    - 不必追求完美的分類

2. **就近 > 集中**
    - 檔案放在使用它的地方附近
    - 避免過度抽象

3. **語意 > 形式**
    - 命名應該表達意圖
    - 結構應該反映功能

4. **簡單 > 複雜**
    - 優先選擇簡單的方案
    - 只在必要時增加複雜度

### 維護建議

- 定期檢視檔案組織是否合理
- 當發現重複邏輯時考慮抽象
- 當目錄過於龐大時考慮拆分
- 保持結構的一致性

### 推翻規則的時機

只有在能清楚回答以下問題時，才推翻規則：
1. 為什麼現有結構不適合？
2. 新結構如何解決問題？
3. 新結構的長期維護成本如何？
4. 是否有更簡單的替代方案？
