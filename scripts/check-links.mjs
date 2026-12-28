#!/usr/bin/env bun
/**
 * Link gate for TS — LAB.
 *
 * Fails (exit 1) when:
 *  - an internal link (](/...) in any MDX page points at a route that does
 *    not exist (broken path), or at a missing heading anchor (broken anchor)
 *  - a page is orphaned: not referenced by any meta.json (sidebar) and not
 *    linked from any other page
 *
 * Single-segment tab roots (e.g. /mastra) are valid: the app redirects them
 * to the tab's first page. Static files under public/ are valid targets.
 *
 * Wired into the Docker production build and CI — a broken link blocks the
 * production image.
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

// Only validate the compiled docs; archived docs are never built.
const DOCS = "content/docs/core";
const ARCHIVE = "content/docs/archive"; // Archived docs are preserved but never compiled into the site.
const PUBLIC = "public";

function walk(dir, ext) {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p, ext));
    else if (e.name.endsWith(ext)) out.push(p);
  }
  return out;
}

// Heading ids are produced by fumadocs-core's remark-heading, which uses
// github-slugger. Import the real slugger when available so this gate
// agrees with the runtime exactly; fall back to a faithful local copy.
let Slugger = null;
try {
  Slugger = (await import("github-slugger")).default;
} catch {
  Slugger = null;
}
function slugifyFallback(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[`*~]/g, "")
    .replace(/‌/g, "") // ZWNJ is stripped by the slugger used at runtime
    .replace(/[^\p{L}\p{N}_\- ]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
}

// --- route inventory -------------------------------------------------------
const pages = walk(DOCS, ".mdx");
const routes = new Map(); // route -> file
for (const f of pages) {
  let rel = relative(DOCS, f).slice(0, -4); // strip .mdx
  if (rel.endsWith("/index")) rel = rel.slice(0, -6);
  routes.set(rel ? `/${rel}` : "/", f);
}
// static assets in public/
const assets = new Set();
if (existsSync(PUBLIC)) {
  for (const f of walk(PUBLIC, "")) assets.add(`/${relative(PUBLIC, f)}`);
  // walk() with empty ext matches everything; keep all files found above
}
// --- archived page routes as valid targets (never compiled) ------
const archivedRoutes = new Set();
if (existsSync(ARCHIVE)) {
  for (const f of walk(ARCHIVE, ".mdx")) {
    let rel = relative(ARCHIVE, f).slice(0, -4);
    if (rel.endsWith("/index")) rel = rel.slice(0, -6);
    const route = rel ? `/${rel}` : "/";
    archivedRoutes.add(route);
  }
}

const tabRoots = new Set(
  readdirSync(DOCS, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => `/${e.name}`),
);

// --- heading anchors per route ---------------------------------------------
function headingsOf(file) {
  const slugs = new Set();
  const slugger = Slugger ? new Slugger() : null;
  const seen = new Map();
  const fallbackSlug = (plain) => {
    const base = slugifyFallback(plain);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    return n === 0 ? base : `${base}-${n}`;
  };
  let inCode = false;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    if (line.trim().startsWith("```")) inCode = !inCode;
    if (inCode) continue;
    const m = line.match(/^#{1,6}\s+(.*)$/);
    if (!m) continue;
    let text = m[1].replace(/\s+#+\s*$/, "");
    // fumadocs remark-heading: trailing [#custom-id] becomes the heading id
    const custom = text.match(/\s*\[#([^\]]+)\]\s*$/);
    if (custom) {
      slugs.add(custom[1]);
      continue;
    }
    // Mirror fumadocs' flattenNode: link labels and inline-code content stay
    // verbatim (including `<...>` inside code), JSX elements are dropped.
    const plain = text
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .split(/(`+[^`]*`+)/)
      .map((part, i) =>
        i % 2
          ? part.replace(/^`+|`+$/g, "")
          : part.replace(/<[^>]+>/g, "").replace(/[`*~]/g, ""),
      )
      .join("");
    slugs.add(slugger ? slugger.slug(plain) : fallbackSlug(plain));
  }
  return slugs;
}
const anchors = new Map();
for (const [route, file] of routes) anchors.set(route, headingsOf(file));

// --- meta.json references ----------------------------------------------------
const metaReferenced = new Set();
for (const metaFile of walk(DOCS, "meta.json")) {
  const dir = relative(DOCS, join(metaFile, ".."));
  let meta;
  try {
    meta = JSON.parse(readFileSync(metaFile, "utf8"));
  } catch {
    continue;
  }
  for (const entry of meta.pages ?? []) {
    if (typeof entry !== "string" || entry.startsWith("---")) continue;
    const route = dir && dir !== "." ? `/${dir}/${entry}` : `/${entry}`;
    metaReferenced.add(route);
    metaReferenced.add(`${route}/index`);
  }
}

// --- scan links ---------------------------------------------------------------
const brokenPaths = [];
const brokenAnchors = [];
const linkedTargets = new Set();
const linkRe = /\]\((\/[^)\s]+)\)|href="(\/[^"]+)"/g;

for (const file of pages) {
  let inCode = false;
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, idx) => {
    if (line.trim().startsWith("```")) inCode = !inCode;
    if (inCode) return;
    const scanLine = line.replace(/`[^`]*`/g, "");
    for (const m of scanLine.matchAll(linkRe)) {
      const raw = m[1] ?? m[2];
      const [path, anchor] = raw.split("#");
      const target = decodeURIComponent(path).replace(/\/$/, "") || "/";
      linkedTargets.add(target);
      if (assets.has(target) || tabRoots.has(target) || archivedRoutes.has(target)) continue;
      if (!routes.has(target)) {
        brokenPaths.push(`${file}:${idx + 1} -> ${raw}`);
      } else if (anchor) {
        const wanted = decodeURIComponent(anchor);
        if (!anchors.get(target)?.has(wanted)) {
          brokenAnchors.push(`${file}:${idx + 1} -> ${raw}`);
        }
      }
    }
  });
}

// --- orphans -------------------------------------------------------------------
const orphans = [];
for (const [route, file] of routes) {
  if (route === "/") continue;
  const folderRoute = route.replace(/\/[^/]+$/, "");
  const isFolderIndex = file.endsWith("/index.mdx");
  const referenced =
    linkedTargets.has(route) ||
    metaReferenced.has(route) ||
    metaReferenced.has(`${folderRoute}/${route.split("/").pop()}`) ||
    (isFolderIndex && metaReferenced.has(route)) ||
    (isFolderIndex && tabRoots.has(route));
  if (!referenced) orphans.push(`${route} (${file})`);
}

let failed = false;
function report(title, items) {
  if (!items.length) return;
  failed = true;
  console.error(`\n✗ ${title} (${items.length})`);
  for (const i of items.slice(0, 60)) console.error(`  ${i}`);
  if (items.length > 60) console.error(`  … and ${items.length - 60} more`);
}
report("Broken internal links", brokenPaths);
report("Broken heading anchors", brokenAnchors);
report("Orphan pages (not in any meta.json and not linked)", orphans);

if (failed) {
  console.error("\ncheck-links: FAILED — production build blocked.");
  process.exit(1);
}
console.log(
  `check-links: OK — ${routes.size} pages, ${linkedTargets.size} internal targets verified, no broken links, no orphans.`,
);
