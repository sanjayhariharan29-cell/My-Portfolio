import type { MetadataRoute } from "next";
import { gazetteData } from "@/data/gazette";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = gazetteData.edition.siteUrl.replace(/\/$/, "");
  const lastModified = new Date("2026-12-19");

  return [
    {
      url: base,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...gazetteData.projects.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
