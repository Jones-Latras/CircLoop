import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const routes = ["", "/scanner", "/marketplace", "/food-waste", "/supply"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route, index) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: index === 0 ? 1 : 0.8,
  }));
}
