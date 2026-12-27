import type { MetadataRoute } from "next";

const siteUrl = "https://bgcatuga.club";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/library`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}
