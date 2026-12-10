import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { PROJECTS } from "@/data/projects";
import { EXPERIMENTS } from "@/data/experiments";
import { LIFE_ENTRIES } from "@/data/life";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/work", "/lab", "/writing", "/life", "/contact"].map(
    (route) => ({
      url: `${SITE.url}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })
  );

  const workRoutes = PROJECTS.map((p) => ({
    url: `${SITE.url}/work/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const labRoutes = EXPERIMENTS.map((e) => ({
    url: `${SITE.url}/lab/${e.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const lifeRoutes = LIFE_ENTRIES.map((l) => ({
    url: `${SITE.url}/life/${l.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...workRoutes, ...labRoutes, ...lifeRoutes];
}
