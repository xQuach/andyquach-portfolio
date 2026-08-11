import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://andyquach.com/sitemap.xml",
    host: "https://andyquach.com",
  };
}
