import type { Localized } from "@/i18n/routing";

/** The tags an article can use. The site always shows them in this order, on the article list and on each article. An article uses the same tags in both languages. */
export const articleTags = [
  { "zh-TW": "前端", en: "Frontend" },
  { "zh-TW": "HTML", en: "HTML" },
  { "zh-TW": "CSS", en: "CSS" },
  { "zh-TW": "JavaScript", en: "JavaScript" },
  { "zh-TW": "TypeScript", en: "TypeScript" },
  { "zh-TW": "React", en: "React" },
  { "zh-TW": "Angular", en: "Angular" },
  { "zh-TW": "Vue", en: "Vue" },
  { "zh-TW": "Web", en: "Web" },
  { "zh-TW": "效能", en: "Performance" },
  { "zh-TW": "網路", en: "Networking" },
  { "zh-TW": "後端", en: "Backend" },
  { "zh-TW": "資料庫", en: "Database" },
  { "zh-TW": "資訊安全", en: "Security" },
  { "zh-TW": "AI", en: "AI" },
  { "zh-TW": "作業系統", en: "Operating Systems" },
  { "zh-TW": "硬體", en: "Hardware" },
  { "zh-TW": "資料結構", en: "Data Structures" },
  { "zh-TW": "演算法", en: "Algorithms" },
  { "zh-TW": "軟體設計", en: "Software Design" },
  { "zh-TW": "軟體工程", en: "Software Engineering" },
  { "zh-TW": "職涯", en: "Career" },
] satisfies Localized[];
