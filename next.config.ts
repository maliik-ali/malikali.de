import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "ciqudcfzwxfviystcwqj.supabase.co" }],
  },
  async redirects() {
    return [
      // Old Framer aliases
      { source: "/projects", destination: "/project", permanent: true },
      // Deleted 2026-12-25; Deutli and WerkUI are on /project
      { source: "/products", destination: "/project", permanent: true },
      { source: "/de/products", destination: "/de/project", permanent: true },
      // Older names and versions of the sales page
      ...["/product-redesign", "/revenue-screen-redesign", "/offer", "/saas", "/saas/more-paying-customers"].flatMap((old) => [
        { source: old, destination: "/redesign", permanent: true },
        { source: `/de${old}`, destination: "/de/redesign", permanent: true },
      ]),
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
