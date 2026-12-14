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
