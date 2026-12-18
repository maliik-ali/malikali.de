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
