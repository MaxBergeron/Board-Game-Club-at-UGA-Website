import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/library"],
      disallow: ["/account/", "/activity-log/", "/admin-view/", "/api/"],
    },
    sitemap: "https://bgcatuga.club/sitemap.xml",
  };
}
