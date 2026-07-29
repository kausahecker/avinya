import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://avinya-studio.vercel.app";
  const now = new Date();
  return ["", "#services", "#geo", "#why", "#consultation"].map((path) => ({
    url: `${base}/${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
