import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained Node server in .next/standalone, for the Docker image (see Dockerfile).
  output: "standalone",
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Images in public/ are already resized WebP (scripts/normalize-images.mjs), so they are served as they are.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
