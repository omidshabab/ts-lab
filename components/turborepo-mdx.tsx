import type { ComponentProps, ReactNode } from "react";
import { Callout } from "fumadocs-ui/components/callout";
import { Tabs as FumadocsTabs, Tab } from "fumadocs-ui/components/tabs";
import turboExamples from "@/lib/turborepo-examples.json";

/**
 * Turborepo's docs are written against Geistdocs. These are the handful of
 * components those pages use, mapped onto fumadocs primitives so the upstream
 * markup keeps working unchanged.
 */

/** Re-exported for pages that import Callout from the upstream docs path. */
export { Callout };

const packageManagers = ["pnpm", "yarn", "npm", "bun", "nub", "aube"];

/** Tabs whose triggers are the package managers, in upstream order. */
export function PackageManagerTabs({ children }: { children: ReactNode }) {
  return <Tabs items={packageManagers}>{children}</Tabs>;
}

/** Tabs whose triggers are the two desktop platforms. */
export function PlatformTabs({ children }: { children: ReactNode }) {
  return <Tabs items={["macOS و Linux", "Windows"]}>{children}</Tabs>;
}

export { Tab };

/** Upstream `guides/tools/create-turbo-callout.tsx`. */
export function CreateTurboCallout() {
  return (
    <Callout type="info">
      این راهنما فرض می‌کنه از{" "}
      <a href="/turborepo/getting-started/installation">create-turbo</a> یا
      ریپویی با ساختار مشابه استفاده می‌کنی.
    </Callout>
  );
}

/** Geistdocs tabs persist a `storageKey`; the upstream prop would leak to the DOM. */
export function Tabs({
  storageKey,
  ...props
}: ComponentProps<typeof FumadocsTabs> & { storageKey?: string }) {
  void storageKey;
  return <FumadocsTabs {...props} />;
}

type Example = {
  slug: string;
  name: string;
  description: string;
  maintainedByCoreTeam: boolean;
};

/** The upstream docs build this table from each example's `meta.json`. */
export function ExamplesTable({
  coreMaintained,
}: {
  coreMaintained?: boolean;
}) {
  const examples = (turboExamples as Example[]).filter((example) =>
    coreMaintained
      ? example.maintainedByCoreTeam
      : !example.maintainedByCoreTeam,
  );

  return (
    <div className="my-6 max-w-full overflow-auto">
      <table>
        <thead>
          <tr>
            <th>نام</th>
            <th>توضیح</th>
          </tr>
        </thead>
        <tbody>
          {examples.map((example) => (
            <tr key={example.slug}>
              <td>
                <a
                  href={`https://github.com/vercel/turborepo/tree/main/examples/${example.slug}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {example.name}
                </a>
              </td>
              <td>{example.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Upstream wraps new features in this badge; here it is a quiet pill. */
export function ExperimentalBadge({ children }: { children?: ReactNode }) {
  return (
    <span className="ms-2 inline-flex translate-y-[-1px] items-center rounded-full border px-2 py-0.5 align-middle text-[11px] leading-none text-fd-muted-foreground">
      {children ?? "آزمایشی"}
    </span>
  );
}

/** A small “read more over there” link, as Geistdocs renders it. */
export function LinkToDocumentation({
  href,
  text,
  children,
}: {
  href: string;
  text?: string;
  children?: ReactNode;
}) {
  const external = !href.startsWith("/");
  return (
    <small className="not-prose block underline">
      <a
        className="inline-flex flex-row gap-2 decoration-1"
        href={href}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        → {text ?? children}
      </a>
    </small>
  );
}

/** Geistdocs renders version-gated blocks; every block here is current. */
export function InVersion({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

type ImageAttrs = {
  alt: string;
  src: string;
  props?: { width?: number; height?: number };
};

/**
 * Light/dark image pair. Plain <img> tags keep the GitHub Pages basePath
 * handling in one place (see components/mdx.tsx).
 */
export function ThemeAwareImage({
  light,
  dark,
  className,
}: {
  light: ImageAttrs;
  dark: ImageAttrs;
  className?: string;
}) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const src = (value: string) =>
    basePath && value.startsWith("/") && !value.startsWith(`${basePath}/`)
      ? `${basePath}${value}`
      : value;

  return (
    <span className={className}>
      <img
        alt={dark.alt}
        src={src(dark.src)}
        width={dark.props?.width}
        height={dark.props?.height}
        loading="lazy"
        className="hidden rounded-lg dark:block"
      />
      <img
        alt={light.alt}
        src={src(light.src)}
        width={light.props?.width}
        height={light.props?.height}
        loading="lazy"
        className="block rounded-lg dark:hidden"
      />
    </span>
  );
}
