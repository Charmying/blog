import { routing } from "@/i18n/routing";
import { createFeedResponse } from "@/lib/feed";

export const dynamic = "force-static";

export function GET() {
  return createFeedResponse(routing.defaultLocale);
}
