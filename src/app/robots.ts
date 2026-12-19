import type { MetadataRoute } from "next";
import { gazetteData } from "@/data/gazette";

export default function robots(): MetadataRoute.Robots {
  const base = gazetteData.edition.siteUrl.replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
