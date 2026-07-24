import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    // Pin the workspace root to this project (a stray lockfile exists in a parent dir).
    root: path.join(__dirname),
  },
};

export default nextConfig;
