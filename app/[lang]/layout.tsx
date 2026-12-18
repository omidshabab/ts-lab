import { RootProvider } from "fumadocs-ui/provider/next";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { i18nProvider } from "fumadocs-ui/i18n";
import "../global.css";
import type { Metadata } from "next";
import { source } from "@/lib/source";
import { baseOptions, translations } from "@/lib/layout.shared";
import { AuthorCard } from "@/components/author-card";
import { isolateTreeNames } from "@/lib/bidi";
import { fontFaceCss } from "@/lib/fonts";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: "TS — LAB",
    template: "%s | TS — LAB",
  },
  description:
    "مستندات فارسی و خودمونی Mastra برای ساختن ایجنت و ورک‌فلو با TypeScript.",
  authors: [{ name: "امید شباب", url: "https://omidshabab.vercel.app" }],
};

export default async function Layout({
  params,
  children,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  const dir = lang === "fa" ? "rtl" : "ltr";

  return (
    <html lang={lang} dir={dir} suppressHydrationWarning>
      <head>
        <link
          rel="sitemap"
          type="application/xml"
          href={`${siteUrl}/sitemap.xml`}
        />
        <link
          rel="alternate"
          type="text/plain"
          title="llms.txt"
          href={`${siteUrl}/llms.txt`}
        />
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
            {children}
          </DocsLayout>
        </RootProvider>
      </body>
    </html>
  );
}
