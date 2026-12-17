import type { MetadataRoute } from "next";
import { canonical, isPublished } from "@/lib/site";
import { source } from "@/lib/source";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return source
    .getPages("fa")
    .filter((page) => isPublished(page.url))
    .map((page) => ({ url: canonical(page.url) }));
}
