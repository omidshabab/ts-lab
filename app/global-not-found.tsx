import { RootProvider } from "fumadocs-ui/provider/next";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { i18nProvider } from "fumadocs-ui/i18n";
import "./global.css";
import type { Metadata } from "next";
import { source } from "@/lib/source";
import { baseOptions, translations } from "@/lib/layout.shared";
import { AuthorCard } from "@/components/author-card";
import { NotFoundContent } from "@/components/not-found-content";
import { isolateTreeNames } from "@/lib/bidi";
import { fontFaceCss } from "@/lib/fonts";

// A static export has no 404 route to match at runtime, so GitHub Pages serves
// the file Next emits for this component. It is a full document: without a
// [lang] segment there is no layout to inherit, and the sidebar is rebuilt here
// so the page looks exactly like the rest of the site.
export const metadata: Metadata = {
  title: "۴۰۴ — پیدا نشد",
  description: "این صفحه وجود نداره، حذف شده یا اسمش عوض شده.",
};

export default function GlobalNotFound() {
  const lang = "fa";

  return (
    <html lang={lang} dir="rtl" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: fontFaceCss }} />
      </head>
      <body className="flex flex-col min-h-screen">
        <RootProvider i18n={i18nProvider(translations, lang)}>
          <DocsLayout
            tree={isolateTreeNames(source.getPageTree(lang))}
            tabMode="auto"
            sidebar={{ footer: <AuthorCard /> }}
            {...baseOptions()}
          >
            <NotFoundContent />
          </DocsLayout>
        </RootProvider>
      </body>
    </html>
  );
}
