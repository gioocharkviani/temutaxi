import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["typeorm", "mysql2", "nodemailer"],
  cacheComponents: true,
  cacheLife: {
    // Public pages: served from the CDN for 5 minutes, then refreshed in the background
    // (Cache-Control: s-maxage=300, stale-while-revalidate=86400). Admin saves refresh them at once.
    site: { stale: 300, revalidate: 300, expire: 300 + 86400 },
  },
  // The page was called "rating" before; old links and search results keep working.
  async redirects() {
    return [{ source: "/:lang(ka|en|ru)/rating", destination: "/:lang/leaderboard", permanent: true }];
  },
  // Sent once, from here only. If Cloudflare is later set to add HSTS too, remove it here.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
