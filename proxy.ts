import { createI18nMiddleware } from "fumadocs-core/i18n/middleware";
import { i18n } from "@/lib/i18n";

export default createI18nMiddleware(i18n);

export const config = {
  // skip API routes, Next.js internals, OG images and static files in /public
  matcher: [
    "/((?!api|_next/static|_next/image|og|llms|favicon.ico|robots.txt|sitemap.xml|fonts/|img/).*)",
  ],
};
