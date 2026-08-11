import type { MetadataRoute } from "next";

const BASE = "https://andyquach.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${BASE}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/work`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/personal`, lastModified, changeFrequency: "yearly", priority: 0.5 },
  ];
}
