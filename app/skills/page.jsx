import SkillsView from "@/components/views/SkillsView";
import { getPortfolioData } from "@/lib/portfolio";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Skills — RAFLY. | Rafly Al Razaq",
  description:
    "Technical stack and engineering capabilities of Rafly Al Razaq across backend, full stack, mobile, databases, and DevOps.",
};

export default async function SkillsPage() {
  const portfolio = await getPortfolioData();
  return <SkillsView portfolio={portfolio} />;
}
