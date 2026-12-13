import { redirect } from "next/navigation";
import { i18n } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;

  if (lang === i18n.defaultLanguage) {
    redirect("/mastra/get-started");
  }

  redirect(`/${lang}/mastra/get-started`);
}
