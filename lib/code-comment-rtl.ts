import type { ShikiTransformer } from "shiki";

type SpanNode = Parameters<NonNullable<ShikiTransformer["span"]>>[0];
type TextNode = Extract<SpanNode["children"][number], { type: "text" }>;

const PERSIAN =
  /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

/** Comment markers that can open a Persian comment in a code block. */
function commentMarker(text: string): string | null {
  const trimmed = text.replace(/^\s+/, "");

  if (trimmed.startsWith("<!--")) return "<!--";
  if (trimmed.startsWith("//")) return "//";
  if (trimmed.startsWith("/*")) return "/*";
  if (trimmed.startsWith("# ") || trimmed === "#") return "#";
  if (trimmed.startsWith("-- ") || trimmed === "--") return "--";
  if (trimmed.startsWith("* ")) return "*";

  return null;
}

/**
 * Persian comments in LTR code need two zones: the marker (`//`) stays in
 * the code flow with its spacing, and only the Persian text becomes an RTL
 * island. Without the split, a whole-comment RTL paragraph moves `//` to
 * the far end and sticks the sentence's last word to the preceding code,
 * and an English word inside the sentence breaks its reading order.
 *
 * The split point is the first Persian character: everything before it
 * (indent, marker, emoji, leading English words) keeps its LTR position.
 */
export const persianCommentTransformer: ShikiTransformer = {
  name: "persian-comment-rtl",
  enforce: "post",
  span(node) {
    if (node.children.some((child) => child.type !== "text")) return;
    const text = node.children.map((child) => (child as TextNode).value).join("");

    if (!commentMarker(text)) return;

    const faIndex = text.search(PERSIAN);
    if (faIndex === -1) return;

    const marker = text.slice(0, faIndex);
    const rest = text.slice(faIndex);

    node.children = [
      { type: "text", value: marker },
      {
        type: "element",
        tagName: "span",
        properties: { className: ["code-comment-fa"] },
        children: [{ type: "text", value: rest }],
      },
    ] as SpanNode["children"];
  },
};
