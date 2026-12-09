import type { MetadataRoute } from "next";

import { getPortfolioContent } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { settings } = await getPortfolioContent();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${settings.url}/sitemap.xml`,
  };
}
