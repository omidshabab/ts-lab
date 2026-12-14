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
import type * as PageTree from "fumadocs-core/page-tree";
import { isolateEnglishPart } from "@/lib/bidi";

/** First page inside a product tab, in sidebar order. */
function firstPageUrl(nodes: PageTree.Node[], prefix: string): string | undefined {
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

  const MDX = page.data.body;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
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
      <PageFooter />
    </DocsPage>
  );
}

export async function generateStaticParams() {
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

  return {
    title: page.data.title,
    description: page.data.description,
  };
}
