import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://stats-manager.com/",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 1,
    },
    {
      url: "https://stats-manager.com/athlopolis",
      lastModified: "2026-10-14",
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
