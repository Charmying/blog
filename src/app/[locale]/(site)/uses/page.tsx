import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/json-ld";
import { LabeledItem, LabeledList } from "@/components/labeled-list";
import { PageHero } from "@/components/page-hero";
import { uses, type UsesItem } from "@/content/uses";
import type { Locale } from "@/i18n/routing";
import { generatePageMetadata } from "@/lib/seo";
import { generateSchemaGraph } from "@/lib/schema";

interface UsesItemListProps {
  items: UsesItem[];
  locale: Locale;
}

function UsesItemList({ items, locale }: UsesItemListProps) {
  return (
    <dl className="space-y-5">
      {items.map((item) => (
        <div key={item.name}>
          <dt className="text-[17px] font-medium leading-snug">{item.name}</dt>
          <dd className="mt-1 text-[15px] leading-relaxed text-(--secondary)">{item.description[locale]}</dd>
        </div>
      ))}
    </dl>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }>; }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "UsesPage" });

  return generatePageMetadata({
    locale,
    path: "/uses",
    title: t("metaTitle"),
    description: t("description"),
  });
}

export default function UsesPage({ params }: { params: Promise<{ locale: string }>; }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("UsesPage");
  const localeKey = locale as Locale;

  const graph = generateSchemaGraph({
    locale,
    path: "/uses",
    name: t("metaTitle"),
    description: t("description"),
    breadcrumbs: [{ name: t("title"), path: "/uses" }],
  });

  return (
    <>
      <JsonLd graph={graph} />
      <PageHero title={t("heroTitle")} subtitle={t("heroSubtitle")} />
      <section className="px-4 py-12 xs:py-14 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <LabeledList>
            {uses.map((section) => (
              <LabeledItem key={section.id} label={section.title[localeKey]}>
                <UsesItemList items={section.items} locale={localeKey} />
                {section.groups?.map((group) => (
                  <div key={group.platform} className="mt-10">
                    <h3 className="mb-3 text-[13px] font-semibold">{group.platform}</h3>
                    <UsesItemList items={group.items} locale={localeKey} />
                  </div>
                ))}
              </LabeledItem>
            ))}
          </LabeledList>
        </div>
      </section>
    </>
  );
}
