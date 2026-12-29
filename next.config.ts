import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // The on-disk cache sometimes returned an old copy of site.css after it was edited,
  // in both "next dev" and "next build". Always compile from the current files instead.
  experimental: {
    turbopackFileSystemCacheForDev: false,
    turbopackFileSystemCacheForBuild: false,
  },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;