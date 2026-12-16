import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";

// Markdown images are plain <img> tags, so Next never applies basePath to them.
// GitHub Pages hosts the site under /<repo>/, so the prefix is added here.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type ImageSource =
  | string
  | { src: string; width?: number; height?: number; blurDataURL?: string };

type ImageProps = Omit<React.ComponentPropsWithoutRef<"img">, "src"> & {
  src?: ImageSource;
};

function MdxImage({ src, alt, width, height, ...props }: ImageProps) {
  // fumadocs imports markdown images through the bundler, so the component gets
  // the imported asset (an object) instead of a plain path.
  const image =
    typeof src === "string" ? { src } : (src as Exclude<ImageSource, string>);
  const raw = image?.src ?? "";
  const alreadyPrefixed = basePath !== "" && raw.startsWith(`${basePath}/`);

  const resolved =
    raw.startsWith("/") && !raw.startsWith("//") && !alreadyPrefixed
      ? `${basePath}${raw}`
      : raw;

  return (
    <img
      src={resolved}
      alt={alt ?? ""}
      width={width ?? image?.width}
      height={height ?? image?.height}
      loading="lazy"
      {...props}
    />
  );
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    img: MdxImage,
    Accordion,
    Accordions,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
