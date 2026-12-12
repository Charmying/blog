import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { getSEOConfig } from "@/lib/seo";
import { RootDocument } from "./root-document";

// One static page answers every unknown URL, so it carries all languages. This sets <html lang> from the URL before paint, and the CSS shows the matching one.
const localeInitScript = `(function(){var l=location.pathname.split("/")[1];if(${JSON.stringify(routing.locales)}.includes(l))document.documentElement.lang=l})();`;

async function NotFoundContent({ locale }: { locale: Locale; }) {
  const t = await getTranslations({ locale, namespace: "NotFoundPage" });

  return (
    <div lang={locale} className="not-found__content">
      <p className="mb-4 text-[17px] font-medium">404</p>
      <h1 className="text-4xl xs:text-5xl font-semibold tracking-[-0.025em] leading-[1.1] mb-5">{t("title")}</h1>
      <p className="text-lg xs:text-xl leading-[1.4] mb-10">{t("description")}</p>
      {/* Plain links, because leaving this page swaps the whole document */}
      <div className="flex flex-wrap justify-center gap-3">
        <a href={getPathname({ locale, href: "/" })} className="inline-flex items-center rounded-full px-6 py-2.5 text-[15px] font-medium no-underline transition-all duration-200 hover:opacity-80 active:scale-[0.98]" style={{ backgroundColor: "var(--foreground)", color: "var(--background)" }}>
          {t("home")}
        </a>
        <a href={getPathname({ locale, href: "/articles" })} className="inline-flex items-center rounded-full px-6 py-2.5 text-[15px] font-medium no-underline bg-(--button-bg) transition-all duration-200 hover:opacity-80 active:scale-[0.98]">
          {t("articles")}
        </a>
      </div>
    </div>
  );
}

export default function NotFound() {
  return (
    <RootDocument lang={routing.defaultLocale}>
      <title>{`404 | ${getSEOConfig().siteName}`}</title>
      <script dangerouslySetInnerHTML={{ __html: localeInitScript }} />
      <main className="flex min-h-dvh items-center justify-center px-4 py-12 text-center">
        {routing.locales.map((locale) => (
          <NotFoundContent key={locale} locale={locale} />
        ))}
      </main>
    </RootDocument>
  );
}
