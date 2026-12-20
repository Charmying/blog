import { getTranslations, setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getInterviewAnswer, getInterviewQuestions, interviewDifficulties } from "@/lib/interview";
import { getPostMetadata } from "@/lib/posts";
import { renderMdx } from "@/lib/render-mdx";
import { generatePageMetadata } from "@/lib/seo";
import { generateSchemaGraph } from "@/lib/schema";
import { QuestionList } from "./question-list";

interface AnswerProps {
  locale: Locale;
  slug: string;
  article?: string;
}

async function Answer({ locale, slug, article }: AnswerProps) {
  const t = await getTranslations({ locale, namespace: "InterviewPage" });
  const { content } = await renderMdx(getInterviewAnswer(locale, slug));

  return (
    <>
      {content}
      {article && (
        <p>
          {t.rich("readMore", {
            title: getPostMetadata(locale, article).title,
            link: (chunks) => <Link href={`/articles/${article}`}>{chunks}</Link>,
          })}
        </p>
      )}
    </>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }>; }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "InterviewPage" });

  return generatePageMetadata({
    locale,
    path: "/interview",
    title: t("metaTitle"),
    description: t("description"),
  });
}

export default async function InterviewPage({ params }: { params: Promise<{ locale: string }>; }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const localeKey = locale as Locale;
  const t = await getTranslations({ locale, namespace: "InterviewPage" });
  const interviewQuestions = getInterviewQuestions(localeKey);
  const topics = [...new Set(interviewQuestions.map(({ topic }) => topic))].map((topic) => ({ id: topic.en, label: topic[localeKey] }));
  const difficulties = interviewDifficulties.map((difficulty) => ({ id: difficulty, label: t(`difficulty.${difficulty}`) }));
  const questions = interviewQuestions.map(({ slug, question, topic, difficulty, isHandsOn, article }) => ({
    slug,
    question,
    topic: topic.en,
    difficulty,
    isHandsOn,
    answer: <Answer key={slug} locale={localeKey} slug={slug} article={article} />,
  }));

  const graph = generateSchemaGraph({
    locale,
    path: "/interview",
    name: t("metaTitle"),
    description: t("description"),
    type: "CollectionPage",
    breadcrumbs: [{ name: t("title"), path: "/interview" }],
  });

  return (
    <>
      <JsonLd graph={graph} />
      <PageHero title={t("heroTitle")} subtitle={t("heroSubtitle")} />
      <QuestionList questions={questions} topics={topics} difficulties={difficulties} />
    </>
  );
}
