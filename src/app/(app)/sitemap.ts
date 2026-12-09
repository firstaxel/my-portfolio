import type { MetadataRoute } from "next";

import { getPortfolioContent } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { settings, projects: contentProjects } = await getPortfolioContent();
  const projects = contentProjects.map((p) => ({
    url: `${settings.url}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: settings.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projects,
  ];
}
