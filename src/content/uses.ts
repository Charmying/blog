import type { Localized } from "@/i18n/routing";

export type UsesItem = {
  name: string;
  description: Localized;
};

export type UsesGroup = {
  platform: "Windows" | "macOS";
  items: UsesItem[];
};

export type UsesSection = {
  id: string;
  title: Localized;
  items: UsesItem[];
  groups?: UsesGroup[];
};

export const uses = [
  {
    id: "hardware",
    title: { "zh-TW": "硬體", en: "Hardware" },
    items: [
      {
        name: "Windows PC",
        description: {
          "zh-TW": "在家用的桌機，搭載 Ryzen 7 7700、Radeon RX 9060 XT 與 32 GB 記憶體",
          en: "My desktop at home, with a Ryzen 7 7700, a Radeon RX 9060 XT, and 32 GB of memory",
        },
      },
      {
        name: "MacBook Pro (M5)",
        description: {
          "zh-TW": "去公司或外出時用，32 GB 記憶體與 1 TB 儲存空間",
          en: "For the office and working on the go, with 32 GB of memory and 1 TB of storage",
        },
      },
      {
        name: "LG UltraGear / Acer KB272",
        description: {
          "zh-TW": "兩台 27 吋螢幕",
          en: "Two 27-inch monitors",
        },
      },
      {
        name: "GravaStar Mercury V60 Pro",
        description: {
          "zh-TW": "60% 配列的磁軸鍵盤",
          en: "A 60% keyboard with magnetic switches",
        },
      },
      {
        name: "Logitech MX Master 3S",
        description: {
          "zh-TW": "辦公用的無線滑鼠",
          en: "A wireless mouse for work",
        },
      },
    ],
  },
  {
    id: "development",
    title: { "zh-TW": "開發", en: "Development" },
    items: [
      {
        name: "VS Code",
        description: {
          "zh-TW": "主要的編輯器，搭配 ESLint、Prettier 與 GitLens",
          en: "My main editor, with ESLint, Prettier, and GitLens",
        },
      },
      {
        name: "mise",
        description: {
          "zh-TW": "管理 Node.js、Python 與 Java 的版本",
          en: "Manages my Node.js, Python, and Java versions",
        },
      },
      {
        name: "Fork",
        description: {
          "zh-TW": "管理分支與 commit 的 Git 圖形介面",
          en: "A Git GUI for managing branches and commits",
        },
      },
      {
        name: "Google Chrome",
        description: {
          "zh-TW": "主要的瀏覽器，也用它的開發者工具除錯",
          en: "My main browser, and DevTools for debugging",
        },
      },
    ],
    groups: [
      {
        platform: "Windows",
        items: [
          {
            name: "Windows Terminal",
            description: {
              "zh-TW": "搭配 PowerShell 7",
              en: "Running PowerShell 7",
            },
          },
        ],
      },
      {
        platform: "macOS",
        items: [
          {
            name: "Warp",
            description: {
              "zh-TW": "搭配 zsh",
              en: "Running zsh",
            },
          },
          {
            name: "Homebrew",
            description: {
              "zh-TW": "安裝命令列工具與 App",
              en: "Installs my command-line tools and apps",
            },
          },
          {
            name: "OrbStack",
            description: {
              "zh-TW": "取代 Docker Desktop，用更輕量的方式跑容器",
              en: "A lighter alternative to Docker Desktop for running containers",
            },
          },
          {
            name: "JMeter",
            description: {
              "zh-TW": "工作上用來做壓力測試",
              en: "For load testing at work",
            },
          },
        ],
      },
    ],
  },
  {
    id: "apps",
    title: { "zh-TW": "App", en: "Apps" },
    items: [
      {
        name: "Claude",
        description: {
          "zh-TW": "寫程式與寫作時的 AI 助手",
          en: "An AI assistant for coding and writing",
        },
      },
      {
        name: "Obsidian",
        description: {
          "zh-TW": "寫筆記，並透過 Git 自動備份",
          en: "For notes, backed up automatically with Git",
        },
      },
      {
        name: "Notion",
        description: {
          "zh-TW": "工作上的文件與規劃",
          en: "For docs and planning at work",
        },
      },
      {
        name: "Figma",
        description: {
          "zh-TW": "工作上的設計稿與介面草圖",
          en: "For design files and UI sketches at work",
        },
      },
    ],
    groups: [
      {
        platform: "macOS",
        items: [
          {
            name: "Rectangle",
            description: {
              "zh-TW": "用鍵盤快捷鍵貼齊視窗",
              en: "Snaps windows into place with keyboard shortcuts",
            },
          },
          {
            name: "Stats",
            description: {
              "zh-TW": "常駐在選單列的系統監控工具",
              en: "A system monitor that lives in the menu bar",
            },
          },
          {
            name: "RunCat Neo",
            description: {
              "zh-TW": "選單列上的史萊姆，CPU 越忙動得越快",
              en: "A slime in the menu bar that speeds up as the CPU gets busier",
            },
          },
          {
            name: "AppCleaner",
            description: {
              "zh-TW": "刪除 App 時一併清掉殘留的檔案",
              en: "Removes apps along with the files they leave behind",
            },
          },
        ],
      },
    ],
  },
  {
    id: "this-site",
    title: { "zh-TW": "這個網站", en: "This site" },
    items: [
      {
        name: "Next.js",
        description: {
          "zh-TW": "App Router 與 React Server Components，每一頁都在建置時產生",
          en: "App Router and React Server Components, with every page generated at build time",
        },
      },
      {
        name: "React",
        description: {
          "zh-TW": "以 React Compiler 自動為元件做 memoization",
          en: "With the React Compiler handling memoization automatically",
        },
      },
      {
        name: "TypeScript",
        description: {
          "zh-TW": "全站使用嚴格模式",
          en: "Strict mode across the whole codebase",
        },
      },
      {
        name: "Tailwind CSS",
        description: {
          "zh-TW": "以 CSS 變數作為設計 token，支援淺色與深色主題",
          en: "With CSS variables as design tokens for the light and dark themes",
        },
      },
      {
        name: "next-intl",
        description: {
          "zh-TW": "繁體中文與英文的路由與翻譯",
          en: "Routing and translations for Traditional Chinese and English",
        },
      },
      {
        name: "MDX",
        description: {
          "zh-TW": "用來撰寫文章，並以 highlight.js、Mermaid 與 KaTeX 呈現程式碼、圖表與數學式",
          en: "For writing articles, with highlight.js, Mermaid, and KaTeX for code, diagrams, and math",
        },
      },
      {
        name: "Giscus",
        description: {
          "zh-TW": "以 GitHub Discussions 為後端的留言",
          en: "Comments backed by GitHub Discussions",
        },
      },
      {
        name: "Vercel",
        description: {
          "zh-TW": "部署與網站分析",
          en: "Hosting and analytics",
        },
      },
    ],
  },
] satisfies UsesSection[];
