import { redirect } from "next/navigation";
import { i18n } from "@/lib/i18n";

// Required for the static export (GitHub Pages); this page only redirects.
export function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}

// redirect() writes the target as-is, so a project site served from /<repo>/
// needs the prefix here too.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;

  if (lang === i18n.defaultLanguage) {
    redirect(`${basePath}/mastra/get-started`);
  }

  redirect(`${basePath}/${lang}/mastra/get-started`);
}
