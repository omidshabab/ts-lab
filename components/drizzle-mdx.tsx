import { Children, type ReactNode } from "react";
import { Callout as FumadocsCallout } from "fumadocs-ui/components/callout";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import { Tabs, Tab } from "fumadocs-ui/components/tabs";
import drizzleVideos from "@/lib/drizzle-videos.json";

/**
 * Drizzle's docs are written for a custom Astro build under
 * `drizzle-team/drizzle-orm-docs` (`src/mdx/*`). These components mirror the
 * handful of wrappers those pages use so the ported pages keep their layout
 * while rendering through fumadocs.
 */

type CalloutType = "default" | "info" | "warning" | "error" | string;

/**
 * Upstream `Callout.astro`: `default` is a plain note, `warning` and `error`
 * get a label when no title is given. `emoji` is accepted but unused upstream,
 * so it is ignored here too.
 */
export function Callout({
  type = "default",
  title,
  emoji,
  collapsed,
  highlighted,
  children,
}: {
  type?: CalloutType;
  title?: ReactNode;
  emoji?: string;
  collapsed?: string;
  highlighted?: boolean;
  children?: ReactNode;
}) {
  void emoji;
  void highlighted;

  const mapped =
    type === "error"
      ? "error"
      : type === "warning"
        ? "warning"
        : type === "success"
          ? "success"
          : "info";

  // Upstream shows a collapsed callout's label until it is opened. Here the
  // label becomes the title so nothing is hidden behind a click.
  const label =
    title ??
    (type === "warning" ? "مهم" : type === "error" ? "هشدار" : collapsed);

  return (
    <FumadocsCallout type={mapped} title={label}>
      {children}
    </FumadocsCallout>
  );
}

/**
 * Upstream `CodeTabs.astro`: `items` are the tab labels and each child code
 * block is one tab. Fumadocs' `<Tab>` resolves by the matching `value`.
 */
export function CodeTabs({
  items,
  children,
}: {
  items: string[];
  children: ReactNode;
}) {
  const panes = Children.toArray(children).filter(
    (child) => typeof child !== "string" || child.trim() !== "",
  );

  return (
    <Tabs items={items}>
      {panes.map((pane, index) => (
        <Tab key={items[index] ?? index} value={items[index]}>
          {pane}
        </Tab>
      ))}
    </Tabs>
  );
}

/**
 * Upstream `Section.astro`: lays code blocks (and their SQL counterparts) out
 * next to each other.
 */
export function Section({ children }: { children: ReactNode }) {
  return (
    <div className="my-4 grid gap-3 md:grid-cols-[repeat(auto-fit,minmax(260px,1fr))] [&>figure]:my-0">
      {children}
    </div>
  );
}

/** Upstream `Flex.astro`. */
export function Flex({ children }: { children: ReactNode }) {
  return (
    <div className="my-6 flex flex-row flex-wrap gap-x-8 gap-y-6">
      {children}
    </div>
  );
}

/** Upstream `LinksList.astro`: a titled group of links. */
export function LinksList({
  title,
  links,
}: {
  title?: string;
  links: [string, string][];
}) {
  return (
    <div className="not-prose my-2">
      {title && <p className="mb-1 font-bold">{title}</p>}
      <div className="flex flex-col gap-1">
        {links.map(([name, href]) => (
          <a
            key={href}
            href={href}
            className="w-fit text-sm text-fd-foreground/80 transition-colors hover:text-fd-primary"
          >
            {name}
          </a>
        ))}
      </div>
    </div>
  );
}

/** Upstream `SimpleLinkCards.astro`: `cards` maps a label to its href. */
export function SimpleLinkCards({ cards }: { cards: Record<string, string> }) {
  return (
    <div className="not-prose my-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Object.entries(cards).map(([label, href]) => (
        <a
          key={href}
          href={href}
          className="flex items-center justify-between gap-3 rounded-lg border bg-fd-card px-4 py-3 font-semibold transition-colors hover:bg-fd-accent"
        >
          <span>{label}</span>
          <span aria-hidden="true">→</span>
        </a>
      ))}
    </div>
  );
}

/** Upstream `Tag.astro`: a small inline label. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose my-1.5 w-fit rounded-sm border bg-fd-secondary px-1.5 py-0.5 text-sm">
      {children}
    </div>
  );
}

/** Upstream `Prerequisites.astro`: a boxed list shown at the top of guides. */
export function Prerequisites({
  title = "این راهنما فرض می‌کنه با این‌ها آشنا باشی:",
  children,
}: {
  title?: string;
  children?: ReactNode;
}) {
  return (
    <div className="not-prose my-4 rounded-sm border bg-fd-secondary/40 p-4 text-sm leading-relaxed">
      <p className="mb-1 font-semibold">{title}</p>
      <div className="[&_p]:my-1 [&_ul]:my-1 [&_ul]:list-disc [&_ul]:ps-5">
        {children}
      </div>
    </div>
  );
}

/** Flatten MDX text children (strings, arrays) into one string. */
function textOf(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (typeof node === "object" && "props" in node) {
    return textOf(
      (node as { props?: { children?: ReactNode } }).props?.children,
    );
  }
  return "";
}

/**
 * Upstream `Npm.astro`: the children are package lines (a leading `-D` marks
 * dev dependencies) and the component renders npm/yarn/pnpm/bun tabs.
 */
export function Npm({ children }: { children?: ReactNode }) {
  const lines = textOf(children)
    .replace(/—/g, "--")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const managers: [string, string][] = [
    ["npm", "npm i"],
    ["yarn", "yarn add"],
    ["pnpm", "pnpm add"],
    ["bun", "bun add"],
  ];

  return (
    <Tabs items={managers.map(([name]) => name)}>
      {managers.map(([name, command]) => (
        <Tab key={name} value={name}>
          <CodeBlock>
            <Pre>
              <code>
                {lines.map((line) => `${command} ${line}`).join("\n")}
              </code>
            </Pre>
          </CodeBlock>
        </Tab>
      ))}
    </Tabs>
  );
}

/** Upstream `WhatsNextPostgres.astro`: two link lists closing the guide. */
export function WhatsNextPostgres() {
  return (
    <Flex>
      <LinksList
        title="مدیریت اسکیما"
        links={[
          ["اسکیمای Drizzle", "/drizzle/sql-schema-declaration"],
          [
            "انواع داده در PostgreSQL",
            "https://orm.drizzle.team/docs/column-types",
          ],
          [
            "ایندکس‌ها و قیدها",
            "https://orm.drizzle.team/docs/indexes-constraints",
          ],
          ["Viewهای دیتابیس", "https://orm.drizzle.team/docs/views"],
          ["Schemaهای دیتابیس", "https://orm.drizzle.team/docs/schemas"],
          ["Sequenceها", "https://orm.drizzle.team/docs/sequences"],
          ["افزونه‌ها", "https://orm.drizzle.team/docs/extensions"],
        ]}
      />
      <LinksList
        title="کوئری‌گیری داده"
        links={[
          ["کوئری‌های رابطه‌ای", "https://orm.drizzle.team/docs/rqb"],
          ["Select", "https://orm.drizzle.team/docs/select"],
          ["Insert", "https://orm.drizzle.team/docs/insert"],
          ["Update", "https://orm.drizzle.team/docs/update"],
          ["Delete", "https://orm.drizzle.team/docs/delete"],
          ["فیلترها", "https://orm.drizzle.team/docs/operators"],
          ["Joinها", "https://orm.drizzle.team/docs/joins"],
          ["عملگر sql``", "https://orm.drizzle.team/docs/sql"],
        ]}
      />
    </Flex>
  );
}

type YoutubeCard = {
  id: string;
  title: string;
  description?: string;
  time: string;
};

/** Upstream `YoutubeCards.astro`, fed from the upstream card list. */
export function YoutubeVideos() {
  const cards = drizzleVideos as YoutubeCard[];
  const decode = (value: string) => value.replace(/&nbsp;/g, " ");

  return (
    <div className="not-prose my-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <a
          key={card.id}
          href={`https://driz.link/yt/${card.id}`}
          target="_blank"
          rel="nofollow noreferrer"
          className="group overflow-hidden rounded-lg border bg-fd-card transition-colors hover:bg-fd-accent"
        >
          <div className="relative">
            <img
              src={`https://img.youtube.com/vi/${card.id}/maxresdefault.jpg`}
              alt={decode(card.title)}
              width={560}
              height={314}
              loading="lazy"
              className="aspect-video w-full object-cover"
            />
            <span className="absolute end-2 bottom-2 rounded bg-black/80 px-1.5 py-0.5 text-xs font-medium text-white">
              {card.time}
            </span>
          </div>
          <div className="p-3">
            <div className="text-sm font-semibold leading-snug">
              {decode(card.title)}
            </div>
            {card.description && (
              <p className="m-0 mt-1 text-xs text-fd-muted-foreground">
                {card.description}
              </p>
            )}
          </div>
        </a>
      ))}
    </div>
  );
}
