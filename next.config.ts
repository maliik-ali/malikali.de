import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "ciqudcfzwxfviystcwqj.supabase.co" }],
  },
  async rewrites() {
    return {
      // Static offer landing page (public/offer/index.html), not in the menu
      beforeFiles: [{ source: "/offer", destination: "/offer/index.html" }],
    };
  },
  async redirects() {
    return [
      // Old Framer aliases
      { source: "/projects", destination: "/project", permanent: true },
      // Renamed 2026-12-23 (English-only page, so /de goes to the same address)
      { source: "/revenue-screen-redesign", destination: "/product-redesign", permanent: true },
      { source: "/de/revenue-screen-redesign", destination: "/product-redesign", permanent: true },
    ];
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
