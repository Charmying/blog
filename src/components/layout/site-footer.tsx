import { getLocale, getTranslations } from "next-intl/server";
import { getContactLinks } from "@/config/profile";
import { siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getFeedUrl } from "@/lib/seo";

const LINK_CLASS_NAME = "no-underline opacity-65 transition-opacity duration-200 hover:opacity-100";

export async function SiteFooter() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: "Footer" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });
  const year = String(new Date().getFullYear());

  return (
    <footer className="border-t border-(--border)">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-3 px-4 pt-10 pb-16 xs:pb-10">
        <nav aria-label={tNav("footerNav")}>
          <ul className="mx-auto flex max-w-56 flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] xs:max-w-none">
            {siteConfig.footerNavItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={LINK_CLASS_NAME}>
                  {tNav(item.labelKey)}
                </Link>
              </li>
            ))}
            {getContactLinks(locale).map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  target={link.isExternal ? "_blank" : undefined}
                  rel={link.isExternal ? "noopener noreferrer" : undefined}
                  className={LINK_CLASS_NAME}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={getFeedUrl(locale)} className={LINK_CLASS_NAME}>
                RSS
              </a>
            </li>
          </ul>
        </nav>
        <p className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[12px]">
          <span>{t("copyright", { year })}</span>
          <Link href="/privacy" className={LINK_CLASS_NAME}>
            {t("privacy")}
          </Link>
        </p>
      </div>
    </footer>
  );
}
