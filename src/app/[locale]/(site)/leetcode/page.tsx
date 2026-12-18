import { use } from "react";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { EmptyState } from "@/components/empty-state";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getAllProblems } from "@/lib/leetcode";
import { generatePageMetadata } from "@/lib/seo";
import { generateSchemaGraph } from "@/lib/schema";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }>; }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "LeetCodePage" });

  return generatePageMetadata({
    locale,
    path: "/leetcode",
    title: t("metaTitle"),
    description: t("description"),
  });
}

function ChevronRight() {
  return (
    <svg className="w-4 h-4 shrink-0 opacity-20 transition duration-200 group-hover:translate-x-0.5 group-hover:opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 18l6-6-6-6" />
    </svg>
  );
}

export default function LeetCodePage({ params }: { params: Promise<{ locale: string }>; }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("LeetCodePage");
  const problems = getAllProblems(locale as Locale);

  const graph = generateSchemaGraph({
    locale,
    path: "/leetcode",
    name: t("metaTitle"),
    description: t("description"),
    type: "CollectionPage",
    breadcrumbs: [{ name: t("title"), path: "/leetcode" }],
  });

  return (
    <>
      <JsonLd graph={graph} />
      <PageHero title={t("heroTitle")} subtitle={t("heroSubtitle")} />
      <section className="px-4 py-12 xs:py-14 sm:py-16">
        <div className="mx-auto max-w-3xl">
          {problems.length === 0 ? (
            <EmptyState message={t("noProblems")} />
          ) : (
            <ul className="-mx-4 border-t border-(--divider)">
              {problems.map((problem) => (
                <li key={problem.slug} className="border-b border-(--divider)">
                  <Link href={`/leetcode/${problem.slug}`} className="group flex items-center gap-4 px-4 py-5 no-underline transition-colors duration-200 hover:bg-(--button-bg)">
                    <span className="w-9 shrink-0 text-[15px] tabular-nums text-(--secondary)">{problem.number}</span>
                    <div className="min-w-0 flex-1">
                      <h2 className="text-[17px] font-semibold tracking-[-0.01em] leading-snug">{problem.title}</h2>
                      <p className="mt-1 text-[13px]">{problem.topics.join(" · ")}</p>
                    </div>
                    <span className="shrink-0 text-[13px] text-(--secondary)">{t(`difficulty.${problem.difficulty}`)}</span>
                    <ChevronRight />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
