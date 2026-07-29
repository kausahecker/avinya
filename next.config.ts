import type { NextConfig } from "next";
import path from "node:path";

// Set GH_PAGES=1 to build the static archive served from
// kausahecker.github.io/avinya. Vercel builds leave these off.
const isGhPages = process.env.GH_PAGES === "1";

const nextConfig: NextConfig = {
  turbopack: {
    // Pin the workspace root to this project (a stray lockfile exists in a parent dir).
    root: path.join(__dirname),
  },
  ...(isGhPages
    ? {
        output: "export" as const,
        basePath: "/avinya",
        assetPrefix: "/avinya",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
};

export default nextConfig;
