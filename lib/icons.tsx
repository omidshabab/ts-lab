import type * as PageTree from "fumadocs-core/page-tree";

/**
 * The navigation is text-only on purpose: no product logos, no decorative
 * glyphs. Folder chevrons stay, because they are what opens a section.
 * This clears any `icon` that a `meta.json` or page frontmatter might still set.
 */
function clearIcon<T extends PageTree.Node>(node: T): T {
  (node as { icon?: unknown }).icon = undefined;
  return node;
}

export function noIconsPlugin() {
  return {
    name: "tslab:no-icons",
    transformPageTree: {
      file: clearIcon,
      folder: clearIcon,
      separator: clearIcon,
    },
  };
}
