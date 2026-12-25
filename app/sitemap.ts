import type { MetadataRoute } from "next";
import { articles, projects, services } from "@/lib/site-content";

const baseUrl = "https://assemblebrand.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixedRoutes = [
    "/",
    ...services.map(({ slug }) => `/services/${slug}`),
    ...projects.map(({ slug }) => `/work/${slug}`),
    ...articles.map(({ slug }) => `/insights/${slug}`),
  ];
  return fixedRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "/" ? "weekly" as const : "monthly" as const,
    priority: route === "/" ? 1 : route.startsWith("/services/") ? 0.8 : route.startsWith("/work/") ? 0.7 : 0.6,
  }));
}
