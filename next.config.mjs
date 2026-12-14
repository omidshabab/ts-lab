import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Hide the floating dev-tools badge in the bottom-left corner.
  devIndicators: false,
};

export default withMDX(config);
