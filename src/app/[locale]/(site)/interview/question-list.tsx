"use client";

import { Suspense, useEffect, useState, type ReactNode, type ToggleEvent } from "react";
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

export function QuestionList({ questions, topics, difficulties }: QuestionListProps) {
  const t = useTranslations("InterviewPage");
  const router = useRouter();
  const [active, setActive] = useState<Filters>({ topic: null, difficulty: null });
  const labels = new Map([...topics, ...difficulties].map(({ id, label }) => [id, label]));
  const getMatches = ({ topic, difficulty }: Filters) =>
    questions.filter((question) => (!topic || question.topic === topic) && (!difficulty || question.difficulty === difficulty));
  const visibleQuestions = getMatches(active);
  const availableDifficulties = difficulties.filter(({ id }) => id === active.difficulty || getMatches({ topic: active.topic, difficulty: id }).length > 0);

  // Runs again once the filters from the URL apply, because the questions they hide move the linked one.
  useEffect(() => {
    openLinkedQuestion();
    window.addEventListener("hashchange", openLinkedQuestion);
    return () => window.removeEventListener("hashchange", openLinkedQuestion);
  }, [active.topic, active.difficulty]);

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
          <div className="mb-8 flex items-center justify-between gap-6">
            <p className="text-sm font-medium tracking-tight">
              {active.topic || active.difficulty ? `${visibleQuestions.length} / ${questions.length}` : t("questionCount", { count: questions.length })}
            </p>
            <Dropdown
              label={t("difficultyFilter")}
              options={[{ value: null, label: t("allDifficulties") }, ...availableDifficulties.map(({ id, label }) => ({ value: id, label }))]}
              value={active.difficulty}
              onChange={(difficulty) => router.push(getFilterHref({ topic: active.topic, difficulty }), { scroll: false })}
            />
          </div>
        )}
        {visibleQuestions.length === 0 ? (
          <EmptyState message={t("noQuestions")} />
        ) : (
          <ul className="-mx-4 border-t border-(--divider)">
            {visibleQuestions.map(({ slug, question, topic, difficulty, isHandsOn, answer }) => (
              <li key={slug} className="border-b border-(--divider)">
                <details id={slug} onToggle={syncHash} className="group scroll-mt-20">
                  <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-4 px-4 py-5 transition-colors duration-200 hover:bg-(--button-bg) [&::-webkit-details-marker]:hidden">
                    <h2 className="text-[17px] font-semibold tracking-[-0.01em] leading-snug">{question}</h2>
                    <span className="mt-1 text-[13px] text-(--secondary)">
                      {[labels.get(topic), labels.get(difficulty), isHandsOn && t("handsOn")].filter(Boolean).join(" · ")}
                    </span>
                    <svg className="col-start-2 row-span-2 row-start-1 w-4 h-4 opacity-40 transition-transform duration-200 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
                    </svg>
                  </summary>
                  <div className="prose-custom px-4 pt-2 pb-4">{answer}</div>
                </details>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
