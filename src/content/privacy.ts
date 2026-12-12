import { profile } from "@/config/profile";
import type { Localized } from "@/i18n/routing";

export type PrivacySection = {
  id: string;
  title: Localized;
  paragraphs: Localized[];
  links?: { label: Localized; href: string }[];
};

export const privacyLastUpdated = "2026-12-12";

export const privacySections: PrivacySection[] = [
  {
    id: "analytics",
    title: { "zh-TW": "流量分析", en: "Analytics" },
    paragraphs: [
      {
        "zh-TW": "用 Google Analytics 和 Vercel Web Analytics 了解哪些文章有人讀、讀者從哪裡來。它們會記錄你瀏覽的頁面、來源網站、裝置與瀏覽器類型，以及大概的地理位置。",
        en: "I use Google Analytics and Vercel Web Analytics to see which articles people read and where readers come from. They record the pages you visit, the site that referred you, your device and browser type, and your approximate location.",
      },
      {
        "zh-TW": "這些資料只用來改善網站，不會用於廣告。",
        en: "This data is only used to improve the site, never for advertising.",
      },
    ],
    links: [
      {
        label: { "zh-TW": "Google 如何使用來自網站或 App 的資訊", en: "How Google uses information from sites or apps that use its services" },
        href: "https://policies.google.com/technologies/partner-sites",
      },
      {
        label: { "zh-TW": "停用 Google Analytics 的瀏覽器外掛程式", en: "Google Analytics opt-out browser add-on" },
        href: "https://tools.google.com/dlpage/gaoptout",
      },
    ],
  },
  {
    id: "cookies",
    title: { "zh-TW": "Cookie", en: "Cookies" },
    paragraphs: [
      {
        "zh-TW": "Google Analytics 會在你的瀏覽器存入名稱以 _ga 開頭的 cookie，用來區分訪客，最長保留 2 年。你可以隨時在瀏覽器設定中刪除。",
        en: "Google Analytics stores cookies whose names start with _ga in your browser to tell visitors apart. They last up to 2 years, and you can delete them at any time in your browser settings.",
      },
      {
        "zh-TW": "如果你在歐洲經濟區、英國或瑞士，這個網站不會存入這些 cookie。",
        en: "If you are in the European Economic Area, the UK, or Switzerland, the site does not set these cookies.",
      },
    ],
  },
  {
    id: "comments",
    title: { "zh-TW": "留言", en: "Comments" },
    paragraphs: [
      {
        "zh-TW": "留言功能由 giscus 提供，內容存放在 GitHub Discussions。留言前需要登入 GitHub，留言會和你的 GitHub 帳號一起公開顯示。登入後，giscus 會把加密的登入憑證存在你的瀏覽器裡。",
        en: "Comments run on giscus and are stored in GitHub Discussions. You need to sign in to GitHub to comment, and your comment appears publicly with your GitHub account. Once you sign in, giscus keeps an encrypted sign-in token in your browser.",
      },
    ],
    links: [
      {
        label: { "zh-TW": "giscus 隱私權政策", en: "giscus privacy policy" },
        href: "https://github.com/giscus/giscus/blob/main/PRIVACY-POLICY.md",
      },
    ],
  },
  {
    id: "preferences",
    title: { "zh-TW": "偏好設定", en: "Preferences" },
    paragraphs: [
      {
        "zh-TW": "你選擇的主題，以及文章列表的檢視與排序方式，只會存在你的瀏覽器裡。",
        en: "Your theme and your article list settings (view and sort order) are stored only in your browser.",
      },
    ],
  },
  {
    id: "hosting",
    title: { "zh-TW": "網站代管", en: "Hosting" },
    paragraphs: [
      {
        "zh-TW": "這個網站由 Vercel 代管，「關於我」頁的圖示來自 jsDelivr，留言區來自 giscus。和任何網站一樣，你的瀏覽器載入內容時，這些服務會收到你的 IP 位址。",
        en: "The site is hosted on Vercel, the icons on the About page come from jsDelivr, and the comment section loads from giscus. As with any website, these services receive your IP address when your browser loads content from them.",
      },
    ],
  },
  {
    id: "contact",
    title: { "zh-TW": "聯絡", en: "Contact" },
    paragraphs: [
      {
        "zh-TW": "如果你寫信給我，我只會用你的信箱回覆你。對這份政策有任何問題，也歡迎來信。",
        en: "If you email me, I only use your address to reply. Questions about this policy are welcome too.",
      },
    ],
    links: [
      {
        label: { "zh-TW": profile.email, en: profile.email },
        href: `mailto:${profile.email}`,
      },
    ],
  },
];
