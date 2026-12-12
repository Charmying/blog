"use client";

import { useTranslations } from "next-intl";
import type { Heading } from "@/lib/headings";
import { useActiveHeading } from "@/lib/hooks";

const ACTIVE_HEADING_OFFSET = 120;

export function TableOfContents({ headings }: { headings: Heading[]; }) {
  const t = useTranslations("ArticlesPage");
  const activeId = useActiveHeading(headings.map((heading) => heading.id), ACTIVE_HEADING_OFFSET);

  const links = headings.map((heading) => (
    <li key={heading.id}>
      <a
        href={`#${heading.id}`}
        aria-current={heading.id === activeId ? "location" : undefined}
        className="block text-[15px] xl:text-[13px] leading-snug wrap-break-word no-underline opacity-60 transition-opacity duration-200 hover:opacity-100 aria-[current]:opacity-100"
      >
        {heading.text}
      </a>
    </li>
  ));

  return (
    <>
      {/* ── Collapsed above the article ── */}
      <div className="px-4 xl:hidden">
        <details className="group border-y border-(--divider)">
          <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[15px] font-semibold [&::-webkit-details-marker]:hidden">
            <span>{t("tableOfContents")}</span>
            <svg className="w-4 h-4 opacity-40 transition-transform duration-200 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
            </svg>
          </summary>
          <nav aria-label={t("tableOfContents")}>
            <ol className="space-y-3 pb-5">{links}</ol>
          </nav>
        </details>
      </div>

      {/* ── Beside the article on wide screens ── */}
      <div className="absolute inset-y-0 left-full ml-6 hidden w-44 pt-16 xl:block">
        <nav aria-label={t("tableOfContents")} className="sticky top-24 max-h-[calc(100vh-12rem)] overflow-y-auto">
          <div className="mb-3 text-[13px] font-semibold">{t("tableOfContents")}</div>
          <ol className="space-y-2.5">{links}</ol>
        </nav>
      </div>
    </>
  );
}
