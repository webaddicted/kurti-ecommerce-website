import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  // Faster local dev: skip component cache + image pipeline work
  cacheComponents: !isDev,
  partialPrefetching: !isDev,
  images: {
    unoptimized: isDev,
    deviceSizes: [640, 828, 1200],
    imageSizes: [128, 256, 384],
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
