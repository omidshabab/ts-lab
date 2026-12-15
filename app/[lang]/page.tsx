import { redirect } from "next/navigation";
import { i18n } from "@/lib/i18n";

// Required for the static export (GitHub Pages); this page only redirects.
export function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;

  if (lang === i18n.defaultLanguage) {
    redirect("/mastra/get-started");
  }

  redirect(`/${lang}/mastra/get-started`);
}
