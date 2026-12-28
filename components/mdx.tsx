import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import { Steps, Step } from "fumadocs-ui/components/steps";
import { Files, File, Folder } from "fumadocs-ui/components/files";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import type { ComponentProps, ReactNode } from "react";
import {
  AgentSetupPrompt,
  Breadcrumbs,
  Callout,
  CodeTab,
  CodeTabs,
  ExternalLinkArrows,
  Flex,
  Image,
  IsSupportedChipGroup,
  LinksList,
  Npm,
  Npx,
  Prerequisites,
  Section,
  Shortcut,
  SimpleLinkCards,
  Stepper,
  TableWrapper,
  Tag,
  WhatsNextPostgres,
  YoutubeCards,
  YoutubeVideos,
} from "./drizzle-mdx";
import { ConnectNile } from "./drizzle-connect";
import {
  GetStartedLinks,
  Guides,
  LatestReleases,
  Tutorials,
} from "./drizzle-indexes";
import {
  WhatsNextCockroach,
  WhatsNextMSSQL,
  WhatsNextMySQL,
  WhatsNextSQLite,
} from "./drizzle-whats-next";
import {
  ExamplesTable,
  ExperimentalBadge,
  CreateTurboCallout,
  InVersion,
  LinkToDocumentation,
  PackageManagerTabs,
  PlatformTabs,
  Tab,
  Tabs,
  ThemeAwareImage,
} from "./turborepo-mdx";

// Markdown images are plain <img> tags, so Next never applies basePath to them.
// GitHub Pages hosts the site under /<repo>/, so the prefix is added here.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// fumadocs imports markdown images through the bundler, so at runtime `src` is
// the imported asset (an object with the emitted URL and its dimensions) rather
// than the path written in the markdown.
type ImportedImage = {
  src: string;
  width?: number;
  height?: number;
  blurDataURL?: string;
};

function MdxImage(props: ComponentProps<"img">) {
  const imported = props.src as unknown as ImportedImage | string | undefined;
  const image =
    typeof imported === "string"
      ? ({ src: imported } satisfies ImportedImage)
      : imported;

  const raw = image?.src ?? "";
  const alreadyPrefixed = basePath !== "" && raw.startsWith(`${basePath}/`);
  const resolved =
    raw.startsWith("/") && !raw.startsWith("//") && !alreadyPrefixed
      ? `${basePath}${raw}`
      : raw;

  return (
    <img
      {...props}
      src={resolved}
      alt={props.alt ?? ""}
      width={props.width ?? image?.width}
      height={props.height ?? image?.height}
      loading={props.loading ?? "lazy"}
    />
  );
}

/**
 * Upstream Starlight content uses `<Fragment slot="collapsed-title">` to give a
 * `Callout` a rich title. MDX only provides `Fragment` when the file imports
 * it, so register a transparent passthrough: `Callout` reads the `slot` prop
 * off its children and nobody else needs the element.
 */
function MDXFragment({ children }: { children?: ReactNode }) {
  return <>{children}</>;
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Fragment: MDXFragment,
    img: MdxImage,
    Accordion,
    Accordions,
    ConnectNile,
    Steps,
    Step,
    Files,
    File,
    Folder,
    PackageManagerTabs,
    PlatformTabs,
    Tab,
    Tabs,
    Callout,
    CodeTab,
    CodeTabs,
    Flex,
    LinksList,
    Npm,
    Prerequisites,
    Section,
    SimpleLinkCards,
    Tag,
    WhatsNextPostgres,
    WhatsNextSQLite,
    WhatsNextMySQL,
    WhatsNextMSSQL,
    WhatsNextCockroach,
    YoutubeCards,
    YoutubeVideos,
    AgentSetupPrompt,
    Breadcrumbs,
    ExternalLinkArrows,
    GetStartedLinks,
    Guides,
    Image,
    IsSupportedChipGroup,
    LatestReleases,
    Npx,
    Shortcut,
    Stepper,
    TableWrapper,
    Tutorials,
    ExamplesTable,
    CreateTurboCallout,
    ExperimentalBadge,
    LinkToDocumentation,
    InVersion,
    ThemeAwareImage,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
