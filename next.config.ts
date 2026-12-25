import type { NextConfig } from "next";

/**
 * What a page may load. Pages are prerendered, so inline scripts can't carry a nonce and need 'unsafe-inline'.
 * Google hosts are for Tag Manager and GA4 (only loaded after consent). A new tool in Tag Manager needs its host here.
 */
const supabase = "https://ciqudcfzwxfviystcwqj.supabase.co";
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://*.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${supabase} https://*.googletagmanager.com https://*.google-analytics.com`,
  `media-src 'self' ${supabase}`,
  "font-src 'self' data:",
  `connect-src 'self' ${supabase} https://*.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com`,
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  // Only on the live site: the dev server needs eval, and previews load Vercel's own toolbar
  ...(process.env.VERCEL_ENV === "production" ? [{ key: "Content-Security-Policy", value: csp }] : []),
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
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
