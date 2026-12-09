import { PortfolioContentProvider } from "@/components/providers/PortfolioContentProvider";
import HomePageClient from "@/components/sections/HomePageClient";
import { getPortfolioContent } from "@/lib/portfolio-data";

export default async function HomePage() {
  const content = await getPortfolioContent();
  return (
    <PortfolioContentProvider content={content}>
      <HomePageClient />
    </PortfolioContentProvider>
  );
}
