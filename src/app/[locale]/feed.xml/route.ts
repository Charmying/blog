import { routing, type Locale } from "@/i18n/routing";
import { createFeedResponse } from "@/lib/feed";

export const dynamic = "force-static";
export const dynamicParams = false;

/** The default locale is served unprefixed by `src/app/feed.xml`, matching `localePrefix: "as-needed"`. */
export function generateStaticParams() {
  return routing.locales.filter((locale) => locale !== routing.defaultLocale).map((locale) => ({ locale }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return createFeedResponse(locale as Locale);
}
