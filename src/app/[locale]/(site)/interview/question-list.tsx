"use client";

import { Suspense, useEffect, useState, type ReactNode, type ToggleEvent } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { EmptyState } from "@/components/empty-state";
import { Link } from "@/i18n/navigation";

interface Topic {
  id: string;
  label: string;
}

interface Question {
  slug: string;
  question: string;
  topic: string;
  isHandsOn: boolean;
  answer: ReactNode;
}

interface QuestionListProps {
  questions: Question[];
  topics: Topic[];
}

interface TopicSyncProps {
  topics: Topic[];
  onChange: (topic: string | null) => void;
}

function TopicSync({ topics, onChange }: TopicSyncProps) {
  const urlTopic = useSearchParams().get("topic");
  const activeTopic = topics.some((topic) => topic.id === urlTopic) ? urlTopic : null;

  useEffect(() => {
    onChange(activeTopic);
  }, [activeTopic, onChange]);

  return null;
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

export function QuestionList({ questions, topics }: QuestionListProps) {
  const t = useTranslations("InterviewPage");
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const topicLabels = new Map(topics.map((topic) => [topic.id, topic.label]));
  const visibleQuestions = activeTopic ? questions.filter((question) => question.topic === activeTopic) : questions;

  // Runs again once the topic from the URL applies, because the questions it hides move the linked one.
  useEffect(() => {
    openLinkedQuestion();
    window.addEventListener("hashchange", openLinkedQuestion);
    return () => window.removeEventListener("hashchange", openLinkedQuestion);
  }, [activeTopic]);

  return (
    <section className="px-4 py-12 xs:py-14 sm:py-16">
      <Suspense fallback={null}>
        <TopicSync topics={topics} onChange={setActiveTopic} />
      </Suspense>
      <div className="mx-auto max-w-3xl">
        {topics.length > 1 && (
          <nav aria-label={t("topicFilter")} className="mb-8 flex flex-wrap gap-2">
            {[{ id: null, label: t("all") }, ...topics].map(({ id, label }) => (
              <Link
                key={label}
                href={id ? { pathname: "/interview", query: { topic: id } } : "/interview"}
                scroll={false}
                aria-current={id === activeTopic ? "true" : undefined}
                className={`article-tag ${id === activeTopic ? "article-tag--active" : ""}`}
              >
                {label}
              </Link>
            ))}
          </nav>
        )}
        {questions.length === 0 ? (
          <EmptyState message={t("noQuestions")} />
        ) : (
          <ul className="-mx-4 border-t border-(--divider)">
            {visibleQuestions.map(({ slug, question, topic, isHandsOn, answer }) => (
              <li key={slug} className="border-b border-(--divider)">
                <details id={slug} onToggle={syncHash} className="group scroll-mt-20">
                  <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-4 px-4 py-5 transition-colors duration-200 hover:bg-(--button-bg) [&::-webkit-details-marker]:hidden">
                    <h2 className="text-[17px] font-semibold tracking-[-0.01em] leading-snug">{question}</h2>
                    <span className="mt-1 text-[13px] text-(--secondary)">
                      {[topicLabels.get(topic), isHandsOn && t("handsOn")].filter(Boolean).join(" · ")}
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
