import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

// Cap the parallel workers when running on CI so the build stays inside the
// container's RAM; local dev is hardly affected.
const ciWorkers = process.env.CI ? { cpus: 1, workerThreads: true } : {};

// GitHub Pages serves a project site from /<repo>/, so every asset and link
// needs that prefix. Local dev and Netlify/Vercel deploys leave it empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

// The static export is uploaded straight to GitHub Pages, which resolves
// /path/ to /path/index.html but not extensionless files.
const isStaticExport = process.env.NEXT_STATIC_EXPORT === "1";

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Hide the floating dev-tools badge in the bottom-left corner.
  devIndicators: false,
  experimental: {
    ...ciWorkers,
    globalNotFound: isStaticExport,
    // ~1950 MDX pages with ~19.7k highlighted code blocks push the webpack
    // compile past a 4 GB heap. This trades a little build time for a much
    // lower peak so the Pages runner stops getting OOM-killed.
    webpackMemoryOptimizations: true,
  },
  basePath,
  trailingSlash: isStaticExport,
  output: isStaticExport ? "export" : undefined,
};

export default withMDX(config);
