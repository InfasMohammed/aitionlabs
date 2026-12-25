import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `npm run build` writes plain HTML/CSS/JS + /public assets to `out/`,
  // ready to deploy on Cloudflare Pages (or any static host).
  output: "export",
  // Each route becomes /route/index.html so static hosts resolve clean URLs.
  trailingSlash: true,
  images: {
    // No image-optimisation server on a static host — images are served as-is from /public.
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
