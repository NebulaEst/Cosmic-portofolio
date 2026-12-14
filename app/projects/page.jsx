import { Suspense } from "react";
import ProjectsView from "@/components/views/ProjectsView";
import { getPortfolioData } from "@/lib/portfolio";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Projects — RAFLY. | Rafly Al Razaq",
  description:
    "Interactive project gallery showcasing Micro-Service, OMDB Application, PBL Project, and Mini Perpus by Rafly Al Razaq.",
};

export default async function ProjectsPage() {
  const portfolio = await getPortfolioData();
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ProjectsView portfolio={portfolio} />
    </Suspense>
  );
}
