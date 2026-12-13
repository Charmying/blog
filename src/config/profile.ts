import type { Locale } from "@/i18n/routing";

export const profile = {
  givenName: "Charmy",
  familyName: "Tseng",
  fullName: "Charmy Tseng",
  fullNameZh: "曾韋翰",
  handle: "charmying",
  email: "charmytseng0118@gmail.com",
  githubUrl: "https://github.com/Charmying",
  linkedinUrl: {
    "zh-TW": "https://www.linkedin.com/in/charmytseng/?locale=zh-TW",
    en: "https://www.linkedin.com/in/charmytseng/?locale=en-US",
  } satisfies Record<Locale, string>,
  alternateNames: [
    "曾韋翰",
    "Charmy",
    "Charmying",
    "Tseng Wei-Han",
    "Tseng Wei Han",
    "Tseng WeiHan",
    "Wei-Han Tseng",
    "WeiHan Tseng",
  ],
  jobTitle: {
    "zh-TW": "軟體工程師",
    en: "Software Engineer",
  } satisfies Record<Locale, string>,
  description: {
    "zh-TW": "曾韋翰 (Charmy Tseng，網路暱稱 Charmy、Charmying) 是來自台灣、專注前端的軟體工程師，從自學程式起步，具備企業級金融系統 Web 與 App 的開發與維運經驗，並以繁體中文與英文撰寫技術文章。",
    en: "Charmy Tseng (曾韋翰, also known as Charmy or Charmying) is a self-taught, frontend-focused software engineer from Taiwan with experience building and maintaining enterprise financial web and mobile apps. Charmy writes technical articles in Traditional Chinese and English.",
  } satisfies Record<Locale, string>,
  knowsAbout: [
    "Software Engineering",
    "Frontend Development",
    "Front-end Development",
    "Web Development",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Angular",
    "Vue.js",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "SCSS",
    "Node.js",
    "UI/UX Design",
    "Web Performance",
    "Responsive Design",
    "Technical SEO",
    "Design Patterns",
    "Computer Networking",
    "Web Security",
    "軟體開發",
    "前端開發",
    "前端工程師",
    "網頁開發",
    "前端技術",
  ],
} as const;

export type ContactLink = {
  id: "email" | "github" | "linkedin";
  label: string;
  href: string;
  isExternal: boolean;
};

export function getContactLinks(locale: Locale): ContactLink[] {
  return [
    { id: "email", label: "Email", href: `mailto:${profile.email}`, isExternal: false },
    { id: "github", label: "GitHub", href: profile.githubUrl, isExternal: true },
    { id: "linkedin", label: "LinkedIn", href: profile.linkedinUrl[locale], isExternal: true },
  ];
}
