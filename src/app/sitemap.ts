import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://avinya-studio.vercel.app";
  const now = new Date();
  return ["", "#services", "#work", "#pricing", "#process", "#about", "#contact"].map((path) => ({
    url: `${base}/${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
