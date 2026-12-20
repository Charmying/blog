import fs from "fs";
import path from "path";
import { articleTags } from "@/config/tags";
import { routing, type Locale, type Localized } from "@/i18n/routing";
import { readMetadata, stripMetadata } from "@/lib/mdx-metadata";

export const interviewDifficulties = ["Basic", "Intermediate", "Advanced"] as const;

const FOLLOW_UP_REGEX = /^\*\*(?:追問：|Follow-up: )(.+)\*\*$/gm;

export interface InterviewQuestion {
  slug: string;
  question: string;
  topic: Localized;
  difficulty: (typeof interviewDifficulties)[number];
  order: number;
  isHandsOn: boolean;
  article?: string;
  /** The follow-up questions inside the answer. */
  followUps: string[];
}

function getQuestionsDir(locale: Locale): string {
  return path.join(process.cwd(), "src/interview", locale);
}

function getQuestionPath(locale: Locale, slug: string): string {
  return path.join(getQuestionsDir(locale), `${slug}.mdx`);
}

function isText(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

function isDifficulty(value: unknown): value is InterviewQuestion["difficulty"] {
  return interviewDifficulties.includes(value as InterviewQuestion["difficulty"]);
}

function getQuestion(locale: Locale, slug: string): InterviewQuestion {
  const content = fs.readFileSync(getQuestionPath(locale, slug), "utf8");
  const { question, topic, difficulty, order, isHandsOn = false, article } = readMetadata(content);
  const tag = articleTags.find((articleTag) => articleTag[locale] === topic);

  if (
    !isText(question) ||
    !tag ||
    !isDifficulty(difficulty) ||
    typeof order !== "number" || !Number.isInteger(order) || order < 1 ||
    typeof isHandsOn !== "boolean" ||
    (article !== undefined && !isText(article))
  ) {
    throw new Error(
      `Invalid metadata in src/interview/${locale}/${slug}.mdx. Expected question, topic (a tag from src/config/tags.ts), difficulty (Basic, Intermediate, or Advanced), and order (a positive integer), plus an optional isHandsOn (true or false) and article (an article's slug).`,
    );
  }

  const followUps = [...content.matchAll(FOLLOW_UP_REGEX)].map(([, followUp]) => followUp.replaceAll("`", ""));

  return { slug, question, topic: tag, difficulty, order, isHandsOn, article, followUps };
}

export function getInterviewAnswer(locale: Locale, slug: string): string {
  return stripMetadata(fs.readFileSync(getQuestionPath(locale, slug), "utf8"));
}

function getQuestionSlugs(): string[] {
  const slugsByLocale = routing.locales.map((locale) => {
    const dir = getQuestionsDir(locale);
    if (!fs.existsSync(dir)) return [];

    return fs.readdirSync(dir)
      .filter((file) => file.endsWith(".mdx"))
      .map((file) => path.basename(file, ".mdx"));
  });
  const slugs = [...new Set(slugsByLocale.flat())];

  routing.locales.forEach((locale, index) => {
    const missing = slugs.filter((slug) => !slugsByLocale[index].includes(slug));

    if (missing.length > 0) {
      throw new Error(`Missing in src/interview/${locale}: ${missing.join(", ")}. Every question needs a file in each language.`);
    }
  });

  return slugs;
}

export function getInterviewQuestions(locale: Locale): InterviewQuestion[] {
  return getQuestionSlugs()
    .map((slug) => getQuestion(locale, slug))
    .sort((a, b) => articleTags.indexOf(a.topic) - articleTags.indexOf(b.topic) || a.order - b.order);
}
