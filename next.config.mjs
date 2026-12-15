import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

// The docs build runs out of memory if Next spawns a worker per core over
// 1300 MDX pages. Cap the parallel workers so the build stays inside the
// available RAM; local dev is hardly affected.
const ciWorkers = process.env.CI ? { cpus: 1, workerThreads: true } : {};

// GitHub Pages deploys a fully static export (see
// .github/workflows/deploy-pages.yml). Local dev and any server build keep
// the default output.
const isStaticExport = process.env.NEXT_STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Hide the floating dev-tools badge in the bottom-left corner.
  devIndicators: false,
  experimental: ciWorkers,
  ...(isStaticExport
    ? {
        output: "export",
        images: { unoptimized: true },
        ...(basePath ? { basePath } : {}),
      }
    : {}),
};

export default withMDX(config);
