import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

// Cap the parallel workers when running on CI so the build stays inside the
// container's RAM; local dev is hardly affected.
const ciWorkers = process.env.CI ? { cpus: 1, workerThreads: true } : {};

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Hide the floating dev-tools badge in the bottom-left corner.
  devIndicators: false,
  experimental: ciWorkers,
  output: process.env.NEXT_STATIC_EXPORT === "1" ? "export" : undefined,
};

export default withMDX(config);
