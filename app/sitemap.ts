import type { MetadataRoute } from "next";
import { players, siteUrl } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/roster/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/3x3/`, changeFrequency: "monthly", priority: 0.7 },
    ...players.map((player) => ({
      url: `${siteUrl}/players/${player.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
