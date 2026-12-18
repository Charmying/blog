import fs from "fs";
import path from "path";
import { routing, type Locale } from "@/i18n/routing";
import { readMetadata, stripMetadata } from "@/lib/mdx-metadata";

const DIFFICULTIES = ["Easy", "Medium", "Hard"] as const;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export interface Problem {
  /** The file name, which matches the slug on leetcode.com. */
  slug: string;
  number: number;
  title: string;
  difficulty: (typeof DIFFICULTIES)[number];
  topics: string[];
  date: string;
  excerpt: string;
}

function getProblemsDir(locale: Locale): string {
  return path.join(process.cwd(), "src/leetcode", locale);
}

function getProblemPath(locale: Locale, slug: string): string {
  return path.join(getProblemsDir(locale), `${slug}.mdx`);
}

function isText(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

function isDifficulty(value: unknown): value is Problem["difficulty"] {
  return DIFFICULTIES.includes(value as Problem["difficulty"]);
}

/** Throws on missing or malformed metadata, so a typo stops the build instead of reaching the page. */
export function getProblem(locale: Locale, slug: string): Problem {
  const { number, title, difficulty, topics, date, excerpt } = readMetadata(fs.readFileSync(getProblemPath(locale, slug), "utf8"));

  if (
    typeof number !== "number" || !Number.isInteger(number) || number < 1 ||
    !isText(title) ||
    !isDifficulty(difficulty) ||
    !Array.isArray(topics) || topics.length === 0 || !topics.every(isText) ||
    !isText(date) || !DATE_REGEX.test(date) ||
    !isText(excerpt)
  ) {
    throw new Error(
      `Invalid metadata in src/leetcode/${locale}/${slug}.mdx. Expected a positive integer number, title, difficulty (Easy, Medium, or Hard), at least one topic, date (YYYY-MM-DD), and excerpt.`,
    );
  }

  return { slug, number, title, difficulty, topics, date, excerpt };
}

export function getProblemContent(locale: Locale, slug: string): string {
  return stripMetadata(fs.readFileSync(getProblemPath(locale, slug), "utf8"));
}

/** Throws if a problem is missing in any language, so hreflang and the language switcher never lead to a missing page. A missing folder means no problems yet, because git does not keep empty folders. */
function getProblemSlugs(): string[] {
  const slugsByLocale = routing.locales.map((locale) => {
    const dir = getProblemsDir(locale);
    if (!fs.existsSync(dir)) return [];

    return fs.readdirSync(dir)
      .filter((file) => file.endsWith(".mdx"))
      .map((file) => path.basename(file, ".mdx"));
  });
  const slugs = [...new Set(slugsByLocale.flat())];

  routing.locales.forEach((locale, index) => {
    const missing = slugs.filter((slug) => !slugsByLocale[index].includes(slug));

    if (missing.length > 0) {
      throw new Error(`Missing in src/leetcode/${locale}: ${missing.join(", ")}. Every problem needs a file in each language.`);
    }
  });

  return slugs;
}

/** Every problem in the given language, in LeetCode order. */
export function getAllProblems(locale: Locale): Problem[] {
  return getProblemSlugs()
    .map((slug) => getProblem(locale, slug))
    .sort((a, b) => a.number - b.number);
}

export function getProblemUrl(slug: string): string {
  return `https://leetcode.com/problems/${slug}/`;
}
