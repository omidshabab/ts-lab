import { Link } from "fumadocs-core/link";
import type * as PageTree from "fumadocs-core/page-tree";
import { isolateEnglishPart } from "@/lib/bidi";

export type SectionLink = {
  url: string;
  name: string;
  description?: string;
};

/** Immediate children of a folder, as links to their own page. */
export function sectionLinks(nodes: PageTree.Node[]): SectionLink[] {
  const items: SectionLink[] = [];

  const clean = (value: string) => value.replaceAll("`", "");

  for (const node of nodes) {
    if (node.type === "page") {
      items.push({
        url: node.url,
        name: clean(node.name as string),
        description:
          typeof node.description === "string"
            ? clean(node.description)
            : undefined,
      });
      continue;
    }

    if (node.type !== "folder") continue;

    // A folder without an index page has no page of its own to land on.
    const url = node.index?.url;
    if (!url) continue;

    items.push({
      url,
      name: node.name as string,
      description:
        typeof node.description === "string" ? node.description : undefined,
    });
  }

  return items;
}

export function SectionLinks({ items }: { items: SectionLink[] }) {
  if (items.length === 0) return null;

  return (
    <section className="mt-14">
      <h2 className="text-[15px] text-fd-foreground">توی این بخش</h2>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {items.map((item) => (
          <Link
            key={item.url}
            href={item.url}
            className="flex flex-col gap-1.5 rounded-lg border p-4 transition-colors hover:bg-fd-accent/50 focus-visible:bg-fd-accent/50"
          >
            <span className="text-[15px] leading-snug text-fd-foreground">
              {isolateEnglishPart(item.name)}
            </span>
            {item.description ? (
              <span className="text-[13px] leading-relaxed text-fd-muted-foreground">
                {item.description}
              </span>
            ) : null}
          </Link>
        ))}
      </div>
    </section>
  );
}
