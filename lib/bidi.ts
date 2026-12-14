import type * as PageTree from "fumadocs-core/page-tree";

// Titles follow «فارسی — English». Inside an RTL paragraph the bidi
// algorithm reorders the Latin run (parentheses land in the wrong place).
// Wrapping only the English part in FIRST STRONG ISOLATE … PDI makes that
// run render LTR while the surrounding Persian text stays exactly as_is —
// the control characters are invisible and change no visible characters.
const FSI = "\u2066";
const PDI = "\u2069";
const LATIN = /[A-Za-z]/;

// Latin runs inside the Persian half ("Date.now()", "Next.js") get isolated
// one by one, so their brackets and dots stay on the run itself.
const LATIN_RUN = /[A-Za-z][A-Za-z0-9_$]*(?:\.[A-Za-z0-9_$]+)*(?:\(\))?/g;

const isolateRuns = (text: string): string =>
  text.replaceAll(LATIN_RUN, (run) => `${FSI}${run}${PDI}`);

export function isolateEnglishPart(title: string): string {
  if (!LATIN.test(title) || title.includes(FSI)) return title;

  const dash = title.indexOf(" — ");
  if (dash !== -1) {
    const persian = title.slice(0, dash);
    const tail = title.slice(dash + 3);
    if (!LATIN.test(tail)) return title;
    return `${isolateRuns(persian)} — ${FSI}${tail}${PDI}`;
  }

  // Latin-first (or pure Latin) titles: isolate the whole string so it
  // renders LTR inside the RTL sidebar/footer.
  if (title.trimStart().match(/^[A-Za-z]/)) return `${FSI}${title}${PDI}`;

  return isolateRuns(title);
}

/** Apply isolateEnglishPart to every name in a page tree (sidebar, tabs, prev/next footer, breadcrumbs). */
export function isolateTreeNames(tree: PageTree.Root): PageTree.Root {
  const walk = (node: PageTree.Node): void => {
    if (typeof node.name === "string") {
      node.name = isolateEnglishPart(node.name);
    }
    if (node.type === "folder") {
      if (node.index) walk(node.index);
      node.children.forEach(walk);
    }
  };
  tree.children.forEach(walk);
  return tree;
}
