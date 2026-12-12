import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/json-ld";
import { LabeledItem, LabeledList } from "@/components/labeled-list";
import { PageHero } from "@/components/page-hero";
import { privacyLastUpdated, privacySections } from "@/content/privacy";
import type { Locale } from "@/i18n/routing";
import { generatePageMetadata } from "@/lib/seo";
import { generateSchemaGraph } from "@/lib/schema";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }>; }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "PrivacyPage" });

  return generatePageMetadata({
    locale,
    path: "/privacy",
    title: t("title"),
    description: t("description"),
  });
}

export default function PrivacyPage({ params }: { params: Promise<{ locale: string }>; }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("PrivacyPage");
  const localeKey = locale as Locale;

  const graph = generateSchemaGraph({
    locale,
    path: "/privacy",
    name: t("title"),
    description: t("description"),
    breadcrumbs: [{ name: t("title"), path: "/privacy" }],
  });

  return (
    <>
      <JsonLd graph={graph} />
      <PageHero title={t("heroTitle")} subtitle={t("heroSubtitle")} />
      <section className="px-4 py-12 xs:py-14 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <LabeledList>
            {privacySections.map((section) => (
              <LabeledItem key={section.id} label={section.title[localeKey]}>
                <div className="space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.en} className="text-[17px] leading-relaxed">{paragraph[localeKey]}</p>
                  ))}
                  {section.links && (
                    <ul className="space-y-2">
                      {section.links.map((link) => {
                        const isExternal = link.href.startsWith("https:");

                        return (
                          <li key={link.href}>
                            <a
                              href={link.href}
                              target={isExternal ? "_blank" : undefined}
                              rel={isExternal ? "noopener noreferrer" : undefined}
                              className="text-[15px] underline underline-offset-[3px] transition-opacity duration-200 hover:opacity-70"
                            >
                              {link.label[localeKey]}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </LabeledItem>
            ))}
          </LabeledList>
          <p className="mt-8 text-[13px]">{t("lastUpdated", { date: privacyLastUpdated })}</p>
        </div>
      </section>
    </>
  );
}
