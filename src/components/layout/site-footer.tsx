import { getLocale, getTranslations } from "next-intl/server";
import { getContactLinks } from "@/config/profile";
import type { Locale } from "@/i18n/routing";
import { getFeedUrl } from "@/lib/seo";

const LINK_CLASS_NAME = "text-[13px] no-underline opacity-60 transition-opacity duration-200 hover:opacity-100";

export async function SiteFooter() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations({ locale, namespace: "Footer" });
  const year = String(new Date().getFullYear());

  return (
    <footer className="border-t border-(--border)">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-3 px-4 py-10">
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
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
        <p className="text-[12px]">{t("copyright", { year })}</p>
      </div>
    </footer>
  );
}
