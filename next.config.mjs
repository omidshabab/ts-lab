import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

// The docs build on Vercel runs out of memory if Next spawns a worker per
// core over 1300 MDX pages. Cap the parallel workers so the build stays
// inside the container's RAM; local dev is hardly affected.
const ciWorkers = process.env.CI ? { cpus: 2, workerThreads: true } : {};

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Hide the floating dev-tools badge in the bottom-left corner.
  devIndicators: false,
  experimental: ciWorkers,
};

export default withMDX(config);
