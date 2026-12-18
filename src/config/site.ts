export type NavItem = {
  href: string;
  labelKey: string;
};

export const siteConfig = {
  navItems: [
    { href: "/", labelKey: "home" },
    { href: "/about", labelKey: "about" },
    { href: "/articles", labelKey: "articles" },
  ] satisfies NavItem[],
  footerNavItems: [
    { href: "/leetcode", labelKey: "leetcode" },
    { href: "/interview", labelKey: "interview" },
    { href: "/uses", labelKey: "uses" },
  ] satisfies NavItem[],
} as const;
