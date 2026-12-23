"use client";

import { Suspense, useEffect, useRef, useState, type ReactNode, type ToggleEvent } from "react";
import { flushSync } from "react-dom";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Dropdown } from "@/components/dropdown";
import { EmptyState } from "@/components/empty-state";
import { Link, useRouter } from "@/i18n/navigation";

interface Option {
  id: string;
  label: string;
}

interface Question {
  slug: string;
  question: string;
  topic: string;
  difficulty: string;
  isHandsOn: boolean;
  answer: ReactNode;
}

interface Filters {
  topic: string | null;
  difficulty: string | null;
}

interface QuestionListProps {
  questions: Question[];
  topics: Option[];
  difficulties: Option[];
}

interface FilterSyncProps {
  topics: Option[];
  difficulties: Option[];
  onChange: (filters: Filters) => void;
}

function getKnownId(options: Option[], id: string | null): string | null {
  return options.some((option) => option.id === id) ? id : null;
}

function FilterSync({ topics, difficulties, onChange }: FilterSyncProps) {
  const searchParams = useSearchParams();
  const topic = getKnownId(topics, searchParams.get("topic"));
  const difficulty = getKnownId(difficulties, searchParams.get("difficulty"));

  useEffect(() => {
    onChange({ topic, difficulty });
  }, [topic, difficulty, onChange]);

  return null;
}

function getFilterHref({ topic, difficulty }: Filters) {
  return { pathname: "/interview", query: { ...(topic && { topic }), ...(difficulty && { difficulty }) } };
}

function openLinkedQuestion() {
  const target = document.getElementById(window.location.hash.slice(1));
  if (!(target instanceof HTMLDetailsElement)) return;

  target.open = true;
  target.scrollIntoView();
}

/** Keeps the address bar on the question that was opened last, so copying the URL shares that question. */
function syncHash({ currentTarget: { id, open } }: ToggleEvent<HTMLDetailsElement>) {
  const { hash, pathname, search } = window.location;

  if (open) {
    window.history.replaceState(null, "", `#${id}`);
  } else if (hash === `#${id}`) {
    window.history.replaceState(null, "", pathname + search);
  }
}

/** Searches the answers already on the page, because passing their text as a prop too would make the page a third heavier. */
function findQuestions(questions: Question[], query: string): string[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const hasTerms = (element?: Element | null) => {
    const text = element?.textContent.toLowerCase() ?? "";
    return terms.every((term) => text.includes(term));
  };
  const matches = questions.map(({ slug }) => slug).filter((slug) => hasTerms(document.getElementById(slug)));
  const titleMatches = matches.filter((slug) => hasTerms(document.getElementById(slug)?.firstElementChild));

  return [...new Set([...titleMatches, ...matches])];
}

export function QuestionList({ questions, topics, difficulties }: QuestionListProps) {
  const t = useTranslations("InterviewPage");
  const router = useRouter();
  const [active, setActive] = useState<Filters>({ topic: null, difficulty: null });
  const [results, setResults] = useState<string[] | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const labels = new Map([...topics, ...difficulties].map(({ id, label }) => [id, label]));
  const getMatches = ({ topic, difficulty }: Filters) =>
    questions.filter((question) => (!topic || question.topic === topic) && (!difficulty || question.difficulty === difficulty));
  const visibleSlugs = getMatches(active).map(({ slug }) => slug).filter((slug) => !results || results.includes(slug));
  const sortedQuestions = results ? [...questions].sort((a, b) => results.indexOf(a.slug) - results.indexOf(b.slug)) : questions;
  const availableDifficulties = difficulties.filter(({ id }) => id === active.difficulty || getMatches({ topic: active.topic, difficulty: id }).length > 0);

  // Runs again once the filters from the URL apply, because the questions they hide move the linked one.
  useEffect(() => {
    openLinkedQuestion();

    const handleHashChange = () => {
      if (searchRef.current) searchRef.current.value = "";
      flushSync(() => setResults(null));
      openLinkedQuestion();
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [active.topic, active.difficulty]);

  const search = (query: string) => setResults(query.trim() ? findQuestions(questions, query) : null);

  return (
    <section className="px-4 py-12 xs:py-14 sm:py-16">
      <Suspense fallback={null}>
        <FilterSync topics={topics} difficulties={difficulties} onChange={setActive} />
      </Suspense>
      <div className="mx-auto max-w-3xl">
        {topics.length > 1 && (
          <nav aria-label={t("topicFilter")} className="mb-8 flex flex-wrap gap-2">
            {[{ id: null, label: t("all") }, ...topics].map(({ id, label }) => {
              const filters = { topic: id, difficulty: active.difficulty };

              return (
                <Link
                  key={label}
                  href={getFilterHref(getMatches(filters).length > 0 ? filters : { topic: id, difficulty: null })}
                  scroll={false}
                  aria-current={id === active.topic ? "true" : undefined}
                  className={`article-tag ${id === active.topic ? "article-tag--active" : ""}`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        )}
        {questions.length > 0 && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <p aria-live="polite" className="text-sm font-medium tracking-tight">
              {active.topic || active.difficulty || results ? `${visibleSlugs.length} / ${questions.length}` : t("questionCount", { count: questions.length })}
            </p>
            <input
              ref={searchRef}
              type="search"
              aria-label={t("search")}
              placeholder={t("search")}
              onChange={({ target, nativeEvent }) => !(nativeEvent as InputEvent).isComposing && search(target.value)}
              onCompositionEnd={({ currentTarget }) => search(currentTarget.value)}
              className="search-field order-first w-full md:order-none md:ml-auto md:w-64"
            />
            <Dropdown
              label={t("difficultyFilter")}
              options={[{ value: null, label: t("allDifficulties") }, ...availableDifficulties.map(({ id, label }) => ({ value: id, label }))]}
              value={active.difficulty}
              onChange={(difficulty) => router.push(getFilterHref({ topic: active.topic, difficulty }), { scroll: false })}
            />
          </div>
        )}
        {visibleSlugs.length === 0 && <EmptyState message={t("noQuestions")} />}
        <ul hidden={visibleSlugs.length === 0} className="-mx-4 border-t border-(--divider)">
          {sortedQuestions.map(({ slug, question, topic, difficulty, isHandsOn, answer }) => (
            <li key={slug} hidden={!visibleSlugs.includes(slug)} className="border-b border-(--divider)">
              <details id={slug} onToggle={syncHash} className="group scroll-mt-20">
                <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-4 px-4 py-5 transition-colors duration-200 hover:bg-(--button-bg) md:grid-cols-[1fr_auto_auto] [&::-webkit-details-marker]:hidden">
                  <h2 className="text-[17px] font-semibold tracking-[-0.01em] leading-snug">{question}</h2>
                  <span className="mt-1 text-[13px] text-(--secondary) md:mt-0">
                    {[labels.get(topic), labels.get(difficulty), isHandsOn && t("handsOn")].filter(Boolean).join(" · ")}
                  </span>
                  <svg className="col-start-2 row-span-2 row-start-1 w-4 h-4 opacity-40 transition-transform duration-200 group-open:rotate-180 md:col-start-3 md:row-span-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <div className="prose-custom px-4 pt-2 pb-4">{answer}</div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
