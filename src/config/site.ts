export type NavItem = {
  href: string;
  labelKey: string;
};

export const siteConfig = {
  navItems: [
    { href: "/about", labelKey: "about" },
    { href: "/articles", labelKey: "articles" },
    { href: "/interview", labelKey: "interview" },
  ] satisfies NavItem[],
  footerNavItems: [
    { href: "/leetcode", labelKey: "leetcode" },
    { href: "/uses", labelKey: "uses" },
  ] satisfies NavItem[],
} as const;
