import type { MetadataRoute } from "next";

import { getPortfolioContent } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { settings } = await getPortfolioContent();
  return {
    name: `${settings.name} — ${settings.tagline}`,
    short_name: settings.brand || settings.firstName,
    description: settings.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#0F0E0C",
    theme_color: "#C45D3E",
    icons: [
      {
        src: "/logo.webp",
        sizes: "any",
        type: "image/webp",
      },
    ],
  };
}
