import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "ciqudcfzwxfviystcwqj.supabase.co" }],
  },
  async rewrites() {
    return {
      // Static product landing pages (public/<slug>/index.html)
      beforeFiles: ["ux-audit", "product-redesign", "design-system"].map((slug) => ({
        source: `/${slug}`,
        destination: `/${slug}/index.html`,
      })),
    };
  },
  async redirects() {
    return [
      // Old Framer aliases
      { source: "/projects", destination: "/project", permanent: true },
      // Old offer / sales pages now live on the product pages
      { source: "/offer", destination: "/product-redesign", permanent: false },
      { source: "/saas/more-paying-customers", destination: "/product-redesign", permanent: false },
      { source: "/revenue-screen-redesign", destination: "/product-redesign", permanent: false },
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
