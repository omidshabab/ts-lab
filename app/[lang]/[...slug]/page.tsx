import { source } from "@/lib/source";
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from "fumadocs-ui/layouts/docs/page";
import { notFound, redirect } from "next/navigation";
import { getMDXComponents } from "@/components/mdx";
import type { Metadata } from "next";
import { createRelativeLink } from "fumadocs-ui/mdx";
import { PageFooter } from "@/components/author-card";
import { SectionLinks, sectionLinks } from "@/components/section-links";
import type * as PageTree from "fumadocs-core/page-tree";
import { isolateEnglishPart } from "@/lib/bidi";
import { canonical, isPublished, siteUrl } from "@/lib/site";

/** First page inside a product tab, in sidebar order. */
function firstPageUrl(
  nodes: PageTree.Node[],
  prefix: string,
): string | undefined {
  for (const node of nodes) {
    if (node.type === "page" && node.url.startsWith(prefix)) return node.url;

    if (node.type === "folder") {
      if (node.index?.url.startsWith(prefix)) return node.index.url;

      const nested: string | undefined = firstPageUrl(node.children, prefix);
      if (nested) return nested;
    }
  }

  return undefined;
}

/** The folder whose own page is `url`, so its children can be listed on it. */
function folderAt(
  nodes: PageTree.Node[],
  url: string,
): PageTree.Folder | undefined {
  for (const node of nodes) {
    if (node.type !== "folder") continue;
    // The folder's own URL: its index page, whether fumadocs attached it as
    // `index` or kept it as a normal child because meta.json lists "index".
    if (node.index?.url === url) return node;
    if (node.$ref?.folder && `/${node.$ref.folder}` === url) return node;
    const nested = folderAt(node.children, url);
    if (nested) return nested;
  }

  return undefined;
}

export default async function Page(props: PageProps<"/[lang]/[...slug]">) {
  const params = await props.params;
  const page = source.getPage(params.slug, params.lang);

  if (!page) {
    // A bare tab URL like /mastra should land on that tab's first page.
    if (params.slug.length === 1) {
      const tree = source.getPageTree(params.lang);
      const target = firstPageUrl(tree.children, `/${params.slug[0]}/`);
      if (target) redirect(target);
    }

    notFound();
  }

  // Async collections keep only frontmatter in memory; the compiled MDX,
  // toc and structured data arrive once the page's body is loaded.
  const loaded = await page.data.load();
  const MDX = loaded.body;
  const tree = source.getPageTree(params.lang);
  const folder = folderAt(tree.children, page.url);
  const children = folder
    ? sectionLinks(folder.children)
        .filter((item) => item.url !== page.url)
        .map((item) => {
          if (item.description) return item;
          const kindPage = source.getPage(
            item.url.split("/").filter(Boolean),
            params.lang,
          );
          return { ...item, description: kindPage?.data.description };
        })
    : [];

  return (
    <DocsPage toc={loaded.toc} full={page.data.full}>
      <DocsTitle>{isolateEnglishPart(page.data.title)}</DocsTitle>
      <DocsDescription className="mb-0">
        {page.data.description}
      </DocsDescription>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            // this allows you to link to other pages with relative file paths
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
      <SectionLinks items={children} />
      <PageFooter />
    </DocsPage>
  );
}

export async function generateStaticParams() {
  // In dev every requested page compiles on demand; precompiling all 1175
  // pages on the first request is what makes the preview crawl.
  if (process.env.NODE_ENV === "development") return [];
  return source.generateParams();
}

export async function generateMetadata(
  props: PageProps<"/[lang]/[...slug]">,
): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug, params.lang);

  // Tab roots redirect to their first page; keep metadata harmless there.
  if (!page) {
    if (params.slug.length > 1) notFound();
    return {};
  }

  const { title, description } = page.data;
  const url = canonical(page.url);
  const image = `${siteUrl}/og.png`;
  return {
    title,
    description,
    robots: isPublished(page.url) ? undefined : { index: false, follow: true },
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "fa_IR",
      siteName: "TS — LAB",
      title,
      description,
      url,
      images: [
        { url: image, width: 1200, height: 630, alt: "مستندات فارسی TS — LAB" },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
