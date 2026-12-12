import type { StaticImageData } from "next/image";
import type { Localized } from "@/i18n/routing";
import restaurantCoverEn from "@/assets/projects/restaurant-ordering-system/en/cover.webp";
import restaurantMenuEn from "@/assets/projects/restaurant-ordering-system/en/menu.webp";
import restaurantOrdersEn from "@/assets/projects/restaurant-ordering-system/en/orders.webp";
import restaurantSalesReportEn from "@/assets/projects/restaurant-ordering-system/en/sales-report.webp";
import restaurantCoverZh from "@/assets/projects/restaurant-ordering-system/zh-TW/cover.webp";
import restaurantMenuZh from "@/assets/projects/restaurant-ordering-system/zh-TW/menu.webp";
import restaurantOrdersZh from "@/assets/projects/restaurant-ordering-system/zh-TW/orders.webp";
import restaurantSalesReportZh from "@/assets/projects/restaurant-ordering-system/zh-TW/sales-report.webp";
import webVitalsCoverEn from "@/assets/projects/web-vitals-inspector/en/cover.webp";
import webVitalsCrawlModesEn from "@/assets/projects/web-vitals-inspector/en/crawl-modes.webp";
import webVitalsReportEn from "@/assets/projects/web-vitals-inspector/en/report.webp";
import webVitalsUrlListEn from "@/assets/projects/web-vitals-inspector/en/url-list.webp";
import webVitalsCoverZh from "@/assets/projects/web-vitals-inspector/zh-TW/cover.webp";
import webVitalsCrawlModesZh from "@/assets/projects/web-vitals-inspector/zh-TW/crawl-modes.webp";
import webVitalsReportZh from "@/assets/projects/web-vitals-inspector/zh-TW/report.webp";
import webVitalsUrlListZh from "@/assets/projects/web-vitals-inspector/zh-TW/url-list.webp";

export type ProjectImage = {
  src: Localized<StaticImageData>;
  alt: Localized;
};

export type ProjectHighlight = {
  title: Localized;
  description: Localized;
  image: ProjectImage;
};

export type ProjectDecision = {
  title: Localized;
  description: Localized;
};

export type Project = {
  slug: string;
  name: Localized;
  tagline: Localized;
  stack: string[];
  programmingLanguage: string;
  repositoryUrl: string;
  downloadUrl?: string;
  /** Imported from `cover.webp`, which the share image route also reads. */
  cover: ProjectImage;
  overview: Localized[];
  highlights: ProjectHighlight[];
  decisions: ProjectDecision[];
  limitations: Localized[];
};

export const projects: Project[] = [
  {
    slug: "web-vitals-inspector",
    name: { "zh-TW": "Web Vitals Inspector", en: "Web Vitals Inspector" },
    tagline: {
      "zh-TW": "一次檢測整個網站 SEO 與 Core Web Vitals 的桌面應用程式",
      en: "A desktop app that audits SEO and Core Web Vitals across an entire website",
    },
    stack: ["Electron", "React", "TypeScript", "Puppeteer", "Lighthouse", "ExcelJS", "Tailwind CSS"],
    programmingLanguage: "TypeScript",
    repositoryUrl: "https://github.com/Charmying/web-vitals-inspector",
    downloadUrl: "https://github.com/Charmying/web-vitals-inspector/releases/latest",
    cover: {
      src: { "zh-TW": webVitalsCoverZh, en: webVitalsCoverEn },
      alt: {
        "zh-TW": "Web Vitals Inspector 分析中的畫面，顯示進度與每個網址的分數",
        en: "Web Vitals Inspector during an audit, showing the progress and each URL's scores",
      },
    },
    overview: [
      {
        "zh-TW": "Lighthouse 每次只檢測一個頁面。Web Vitals Inspector 會找出整個網站的頁面、逐頁檢測，再把結果整理成一份 Excel 報告。",
        en: "Lighthouse audits one page per run. Web Vitals Inspector finds the pages on a site, audits each one, and puts all the results in one Excel report.",
      },
      {
        "zh-TW": "支援 Windows 與 macOS，報告可以輸出中文或英文。推送版本標籤後，GitHub Actions 會自動建置安裝檔並發布新版本。",
        en: "It runs on Windows and macOS and writes reports in English or Chinese. When I push a version tag, GitHub Actions builds the installers and publishes a release.",
      },
    ],
    highlights: [
      {
        title: { "zh-TW": "三種輸入，五個步驟", en: "Three inputs, five steps" },
        description: {
          "zh-TW": "可以爬取整個網站、分析單一網址，或匯入自己的網址清單。接下來依序是網址清單、設定、執行與完成；只分析單一網址時不用確認清單，會直接進入設定。",
          en: "You can crawl a whole site, check a single URL, or import your own list. From there it moves through the URL list, the settings, the run, and the report. A single URL skips the list and goes straight to settings.",
        },
        image: {
          src: { "zh-TW": webVitalsCrawlModesZh, en: webVitalsCrawlModesEn },
          alt: {
            "zh-TW": "選擇分析模式的畫面：爬取整站、單一網址或上傳清單",
            en: "Choosing an analysis mode: crawl a site, a single URL, or an uploaded list",
          },
        },
      },
      {
        title: { "zh-TW": "自動探索頁面", en: "Automatic page discovery" },
        description: {
          "zh-TW": "從 Sitemap、Wayback Machine、Google 與 Bing 搜尋結果及遞迴爬取收集網址，過濾追蹤參數、去除重複，再區分出適合做 SEO 分析的頁面。",
          en: "It gathers URLs from sitemaps, the Wayback Machine, Google and Bing search results, and a recursive crawl. Then it strips tracking parameters, drops duplicates, and picks out the pages worth auditing for SEO.",
        },
        image: {
          src: { "zh-TW": webVitalsUrlListZh, en: webVitalsUrlListEn },
          alt: {
            "zh-TW": "網址清單畫面，區分 SEO 網址與所有網址",
            en: "The URL list, split into SEO URLs and all URLs",
          },
        },
      },
      {
        title: { "zh-TW": "問題分級的 Excel 報告", en: "A report with prioritized issues" },
        description: {
          "zh-TW": "除了 Lighthouse 分數，也會檢查 noindex、canonical、標題長度與跨頁重複等 SEO 規則，並把問題分成 P0 到 P3 四個等級。報告共有六個工作表，主管摘要整理重點，高頻問題列出最常見的問題，問題明細則逐頁寫出修正方式。",
          en: "Beyond Lighthouse scores, it checks SEO rules such as noindex, canonical URLs, title length, and duplicates across pages, and ranks each issue from P0 to P3. The report has six sheets, from an executive summary for leadership to issue details that tell engineers how to fix each page.",
        },
        image: {
          src: { "zh-TW": webVitalsReportZh, en: webVitalsReportEn },
          alt: {
            "zh-TW": "分析完成畫面，列出 Excel 報告的六個工作表",
            en: "The finished audit, listing the six sheets of the Excel report",
          },
        },
      },
    ],
    decisions: [
      {
        title: { "zh-TW": "用 Electron，而不是網頁", en: "Electron instead of a web app" },
        description: {
          "zh-TW": "工具需要啟動並控制完整的 Chromium 來執行 Lighthouse 與擷取頁面資料，這在網頁裡做不到。Electron 還提供原生的檔案對話框與檔案系統存取，一套程式碼就能支援 Windows 與 macOS。",
          en: "The tool has to launch and control a full Chromium to run Lighthouse and read page data, which a web app can't do. Electron also gives it native file dialogs, file system access, and one codebase for Windows and macOS.",
        },
      },
      {
        title: { "zh-TW": "固定三個 Chrome，定期回收", en: "A pool of three Chrome instances" },
        description: {
          "zh-TW": "原本每個網址都會啟動一個新的 Chrome，現在改由 Chrome Pool 固定維持三個實例。每個實例跑完 25 次分析或分析失敗時，就強制結束整個程序樹並重新啟動。這樣記憶體就不會越積越多，避免超過 300 個網址的長時間分析中途當機。",
          en: "Each URL used to launch its own Chrome. Now a pool keeps exactly three instances. After 25 audits, or after any failure, an instance is killed along with its process tree and relaunched. That stops memory from piling up and keeps runs of more than 300 URLs from crashing.",
        },
      },
      {
        title: { "zh-TW": "記憶體吃緊時自動暫停", en: "Pausing under memory pressure" },
        description: {
          "zh-TW": "每個網址開始前都會檢查 heap 用量，達到上限的 80% 就先暫停，降到 60% 以下再繼續。每份 5 到 15 MB 的完整 Lighthouse 報告，取出需要的欄位後也會立刻釋放。",
          en: "Before auditing each URL, it checks heap usage and pauses once it reaches 80% of the limit, resuming when usage falls below 60%. Each full Lighthouse report, 5 to 15 MB, is freed as soon as the needed fields are copied out.",
        },
      },
      {
        title: { "zh-TW": "大批次分段執行", en: "Large batches in chunks" },
        description: {
          "zh-TW": "大批次分析會自動切成每段 200 個網址，段與段之間執行垃圾回收。在本機模擬網站的壓力測試中，1,200 個網址全部分析成功。",
          en: "Large batches run in chunks of 200 URLs, with garbage collection in between. In a stress test against a local mock site, all 1,200 URLs were audited successfully.",
        },
      },
      {
        title: { "zh-TW": "不使用狀態管理函式庫", en: "No state management library" },
        description: {
          "zh-TW": "整個流程是五個步驟的線性狀態機，狀態集中在一個元件裡就夠了。這麼單純的流程，引入 Redux 或 Zustand 反而得不償失。",
          en: "The workflow is a linear five-step state machine, and one component can hold all of its state. For a flow this simple, Redux or Zustand would add more complexity than they're worth.",
        },
      },
      {
        title: { "zh-TW": "macOS 加上 ad-hoc 簽章", en: "Ad-hoc signing on macOS" },
        description: {
          "zh-TW": "Apple 晶片的 Mac 會把完全沒有簽章的 App 視為已損毀，而且無法略過。打包時加上免費的 ad-hoc 簽章後，就只會出現無法驗證開發者的警告，使用者可以到「隱私權與安全性」手動允許開啟。",
          en: "Apple silicon Macs treat a completely unsigned app as damaged, with no way around it. A free ad-hoc signature added at build time turns that into an unidentified developer warning, which users can get past in Privacy & Security.",
        },
      },
    ],
    limitations: [
      {
        "zh-TW": "安裝檔沒有使用受信任的開發者憑證簽署，Windows 會跳出 SmartScreen 警告，macOS 第一次開啟時也要手動允許。",
        en: "The installers aren't signed with a trusted developer certificate, so Windows shows a SmartScreen warning and macOS needs manual approval the first time.",
      },
      {
        "zh-TW": "Lighthouse 的分數會受網路與電腦效能影響，同一個網址每次的結果可能略有不同。",
        en: "Lighthouse scores depend on the network and the machine, so the same URL can score a little differently from run to run.",
      },
    ],
  },
  {
    slug: "restaurant-ordering-system",
    name: { "zh-TW": "餐廳點餐系統", en: "Restaurant Ordering System" },
    tagline: {
      "zh-TW": "顧客掃 QR Code 點餐、後台即時接單的全端餐廳系統",
      en: "A full-stack restaurant system where guests order by QR code and staff see orders in real time",
    },
    stack: ["Angular", "NestJS", "MongoDB", "Socket.IO", "TypeScript", "Tailwind CSS"],
    programmingLanguage: "TypeScript",
    repositoryUrl: "https://github.com/Charmying/restaurant-ordering-system",
    cover: {
      src: { "zh-TW": restaurantCoverZh, en: restaurantCoverEn },
      alt: {
        "zh-TW": "桌位管理畫面，顯示每張桌子的使用狀態",
        en: "Table management, showing the status of each table",
      },
    },
    overview: [
      {
        "zh-TW": "顧客掃描桌上的 QR Code 就能點餐，新訂單會即時出現在管理後台；店員也在後台管理桌位、菜單、營業報表與帳號。",
        en: "Guests scan the QR code on their table to order, and new orders show up on the dashboard right away. Staff also manage tables, the menu, sales reports, and accounts from there.",
      },
      {
        "zh-TW": "這是我用來練習前後端整合、資料庫、身分驗證與即時通訊的個人專案。系統曾部署上線並連接 MongoDB，目前暫時下架，所以這裡用截圖說明。",
        en: "I built it as a personal project to practice frontend and backend integration, databases, authentication, and real-time communication. It was deployed to production with MongoDB and is offline for now, so the screenshots below show how it works.",
      },
    ],
    highlights: [
      {
        title: { "zh-TW": "掃 QR Code 就能點餐", en: "Order by scanning a QR code" },
        description: {
          "zh-TW": "顧客不用安裝 App，用手機就能瀏覽菜單、挑選餐點與選項，確認購物車後送出訂單。",
          en: "There's nothing to install. Guests browse the menu on their phone, pick dishes and options, check the cart, and send the order.",
        },
        image: {
          src: { "zh-TW": restaurantMenuZh, en: restaurantMenuEn },
          alt: {
            "zh-TW": "手機上的點餐菜單",
            en: "The ordering menu on a phone",
          },
        },
      },
      {
        title: { "zh-TW": "訂單即時送到後台", en: "Orders arrive in real time" },
        description: {
          "zh-TW": "新訂單、出菜、取消與服務鈴都透過 Socket.IO 即時推送，後台不用重新整理就能看到最新狀態。",
          en: "New orders, served dishes, cancellations, and service calls are pushed over Socket.IO, so the dashboard stays up to date without a refresh.",
        },
        image: {
          src: { "zh-TW": restaurantOrdersZh, en: restaurantOrdersEn },
          alt: {
            "zh-TW": "訂單管理畫面，區分待處理與已出菜的訂單",
            en: "Order management, split into pending and served orders",
          },
        },
      },
      {
        title: { "zh-TW": "營業報表", en: "Sales reports" },
        description: {
          "zh-TW": "管理者以上的角色可以查看本日、本週、本月、全部或自訂期間的營業額、訂單數、平均每單金額與餐點銷售排行。",
          en: "Managers and above can see revenue, order count, average order value, and best sellers for today, this week, this month, all time, or a custom range.",
        },
        image: {
          src: { "zh-TW": restaurantSalesReportZh, en: restaurantSalesReportEn },
          alt: {
            "zh-TW": "營業報表畫面，顯示營業額、訂單數與餐點銷售排行",
            en: "The sales report with revenue, order count, and best sellers",
          },
        },
      },
    ],
    decisions: [
      {
        title: { "zh-TW": "前後端分離", en: "Separate frontend and backend" },
        description: {
          "zh-TW": "前端採用 Angular 的 standalone 元件與 signals，後端使用 NestJS 搭配 MongoDB 與 Mongoose，兩邊透過 REST API 溝通，API 文件由 Swagger 產生。",
          en: "The frontend uses Angular standalone components and signals, and the backend uses NestJS with MongoDB and Mongoose. They talk over a REST API documented with Swagger.",
        },
      },
      {
        title: { "zh-TW": "每次開桌換一組 QR Code", en: "A fresh QR code for each party" },
        description: {
          "zh-TW": "開桌時會產生新的 token 放進 QR Code，下單時必須附上相符的 token，結帳或重設桌位後就會清除。上一組客人用過的 QR Code 連結，離開後就不能再拿來點餐。",
          en: "Opening a table generates a new token for its QR code, and every order has to carry a matching token. Checkout or a table reset clears it, so a link from an earlier party can't be used to order again.",
        },
      },
      {
        title: { "zh-TW": "用 Socket.IO 推送即時事件", en: "Real-time events over Socket.IO" },
        description: {
          "zh-TW": "訂單、桌位、菜單、留言與服務鈴有變動時，伺服器會廣播對應的事件，後台只訂閱需要的事件來更新畫面，不必反覆呼叫 API。",
          en: "The server broadcasts an event whenever an order, table, menu item, message, or service call changes, and the dashboard subscribes to the ones it needs instead of polling the API.",
        },
      },
      {
        title: { "zh-TW": "雙 JWT 與 token 輪替", en: "Rotating access and refresh tokens" },
        description: {
          "zh-TW": "登入後會發行 access token 與 refresh token。每次更新都會同時換發兩者，並覆寫資料庫裡的 refresh token；登出時則會清除，讓舊的 refresh token 無法再用。密碼以 bcrypt 雜湊儲存。",
          en: "Signing in issues an access token and a refresh token. Every refresh replaces both and updates the stored refresh token, and signing out deletes it so it can't be reused. Passwords are hashed with bcrypt.",
        },
      },
      {
        title: { "zh-TW": "集中管理角色權限", en: "Centralized role checks" },
        description: {
          "zh-TW": "員工、管理者與超級管理者構成角色階層，由全域的 Guard 統一檢查，每個路由只要標註需要的角色就好。",
          en: "Employee, manager, and super admin form a role hierarchy that global guards enforce. Each route just declares the role it needs.",
        },
      },
      {
        title: { "zh-TW": "語意化的設計 token", en: "Semantic design tokens" },
        description: {
          "zh-TW": "淺色與深色主題建立在 surface、text、border 等語意化的色彩 token 上，切換主題只要替換 token 的值，不用改動元件。",
          en: "Light and dark themes are built on semantic color tokens such as surface, text, and border. Switching themes swaps the token values and leaves components untouched.",
        },
      },
    ],
    limitations: [
      {
        "zh-TW": "即時頻道目前沒有身分驗證，也沒有分房間，每個事件都會廣播給所有連線。",
        en: "The real-time channel has no authentication yet, and every event goes to every connected client instead of being split into rooms.",
      },
      {
        "zh-TW": "自動化測試還很少。",
        en: "There are very few automated tests so far.",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
