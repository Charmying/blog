"use client";

import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { getPathname, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const localeLabels: Record<Locale, string> = {
  "zh-TW": "中",
  en: "EN",
};

const localeNames: Record<Locale, string> = {
  "zh-TW": "繁體中文",
  en: "English",
};

const ARTICLE_PATTERN = /^\/articles\/(.+)$/;

export function LocaleSwitcher({ availableSlugs }: { availableSlugs?: Record<Locale, string[]>; }) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("Nav");
  const nextLocale: Locale = locale === "zh-TW" ? "en" : "zh-TW";
  const replaceWithNextLocale = (href: string) => router.replace(getPathname({ href, locale: nextLocale }));

  function handleSwitch() {
    const match = pathname.match(ARTICLE_PATTERN);
    if (match && availableSlugs) {
      const slug = decodeURIComponent(match[1]);
      const existsInTarget = availableSlugs[nextLocale]?.includes(slug);
      if (!existsInTarget) {
        replaceWithNextLocale("/articles");
        return;
      }
    }

    // An article's heading ids come from its text, so its hash only works in one language.
    const { search, hash } = window.location;
    replaceWithNextLocale(`${pathname}${search}${match ? "" : hash}`);
  }

  return (
    <button
      type="button"
      onClick={handleSwitch}
      aria-label={t("switchLocale", { locale: localeNames[nextLocale] })}
      className="inline-flex items-center justify-center h-9 px-2.5 text-[13px] font-medium text-foreground cursor-pointer transition-colors duration-200"
    >
      {localeLabels[nextLocale]}
    </button>
  );
}
