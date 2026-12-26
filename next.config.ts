import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import { ARTICLE_REDIRECTS } from "./src/config/article-redirects";
import { PLACE_REDIRECTS } from "./src/config/place-redirects";

const DIRECTORY_CATEGORY_REDIRECTS = [
  "food-drink",
  "bars-nightlife",
  "beaches-outdoors",
  "attractions",
  "shopping",
  "services",
  "hotels-lodging",
].map((category) => ({
  source: "/places",
  has: [{ type: "query" as const, key: "category", value: category }],
  destination: `/directory/${category}`,
  statusCode: 301 as const,
}));

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
  // Block metadata for every user agent so title, description, and canonical
  // render inside <head> instead of streaming into <body>.
  htmlLimitedBots: /.*/,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
    ],
  },
  async redirects() {
    return [
      ...ARTICLE_REDIRECTS,
      ...PLACE_REDIRECTS,
      ...DIRECTORY_CATEGORY_REDIRECTS,
      {
        source: "/places",
        destination: "/directory",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    const longCache = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    return [
      { source: "/map-assets/:path*", headers: longCache },
      { source: "/maplibre/:path*", headers: longCache },
      { source: "/_next/static/:path*", headers: longCache },
      { source: "/brand/:path*", headers: longCache },
      { source: "/images/:path*", headers: longCache },
      { source: "/og-default.png", headers: longCache },
      { source: "/icon-48.png", headers: longCache },
      { source: "/icon-96.png", headers: longCache },
      { source: "/icon-192.png", headers: longCache },
      { source: "/icon-512.png", headers: longCache },
      { source: "/apple-touch-icon.png", headers: longCache },
      { source: "/favicon.ico", headers: longCache },
    ];
  },
};

export default nextConfig;

// Remote bindings are for `next dev` only. `next build` should not open a Wrangler
// remote proxy session, which requires interactive Cloudflare auth.
if (process.argv.includes("dev")) {
  void initOpenNextCloudflareForDev({
    remoteBindings: true,
  });
}
