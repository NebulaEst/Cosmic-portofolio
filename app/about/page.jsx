import AboutView from "@/components/views/AboutView";
import { getPortfolioData } from "@/lib/portfolio";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "About — RAFLY. | Rafly Al Razaq",
  description:
    "Background, education at Politeknik Negeri Padang, technical interests, engineering philosophy, and languages of Rafly Al Razaq.",
};

export default async function AboutPage() {
  const portfolio = await getPortfolioData();
  return <AboutView portfolio={portfolio} />;
}
