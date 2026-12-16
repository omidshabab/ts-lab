import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import type { ComponentProps } from "react";

// Markdown images are plain <img> tags, so Next never applies basePath to them.
// GitHub Pages hosts the site under /<repo>/, so the prefix is added here.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function MdxImage({ src, alt, ...props }: ComponentProps<"img">) {
  const resolved =
    typeof src === "string" && src.startsWith("/") && !src.startsWith("//")
      ? `${basePath}${src}`
      : src;

  return <img src={resolved} alt={alt ?? ""} loading="lazy" {...props} />;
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
