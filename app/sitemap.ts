import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

/**
 * Карта сайта формируется автоматически, как только в site-config.ts
 * будет указан окончательный домен (siteUrl). До этого она пустая.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.siteUrl) return [];
  return [
    {
      url: `${siteConfig.siteUrl.replace(/\/$/, "")}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
