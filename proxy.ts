import { createI18nMiddleware } from "fumadocs-core/i18n/middleware";
import { i18n } from "@/lib/i18n";

export default createI18nMiddleware(i18n);

export const config = {
  // skip API routes, Next.js internals, OG images, static files in /public and
  // anything with a file extension (public/ is served at the root, so image
  // paths like /turborepo/docs/x.png must not be rewritten to /fa/...)
  matcher: [
    "/((?!api|_next/static|_next/image|og|llms|favicon.ico|robots.txt|sitemap.xml|fonts/|img/|.*\\.[a-zA-Z0-9]+$).*)",
  ],
};
