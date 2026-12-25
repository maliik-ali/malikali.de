import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Styles travel inside the HTML, so the first view does not wait for a second request
  experimental: { inlineCss: true },
  async headers() {
    return [
      // File names are unique per image and width, so browsers may keep them for good
      { source: "/images/site/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/:dir(images|videos)/:file", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] },
    ];
  },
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
