import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { PROJECTS } from "@/content/projects";

const BASE = site.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${site.updated}T00:00:00Z`);
  return [
    { url: `${BASE}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/work`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/projects`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    ...PROJECTS.map((p) => ({
      url: `${BASE}/projects/${p.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${BASE}/personal`, lastModified, changeFrequency: "yearly", priority: 0.5 },
  ];
}
