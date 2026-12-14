import HomeView from "@/components/views/HomeView";
import { getPortfolioData } from "@/lib/portfolio";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const portfolio = await getPortfolioData();
  return <HomeView portfolio={portfolio} />;
}
