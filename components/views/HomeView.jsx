"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { HeroOrbital } from "@/components/three/ThreeSceneMount";
import TiltCard from "@/components/three/TiltCard";
import ProjectVisual from "@/components/ProjectVisual";
import MotionReveal from "@/components/MotionReveal";

function FocusIcon({ kind }) {
  if (kind === "backend") {
    return (
      <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <polygon points="16,3 28,10 28,22 16,29 4,22 4,10" stroke="#C47CD6" strokeWidth="1.5" />
        <circle cx="16" cy="16" r="4" stroke="#6382C4" strokeWidth="1.5" />
      </svg>
    );
  }
  if (kind === "fullstack") {
    return (
      <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="11" stroke="#6382C4" strokeWidth="1.5" strokeDasharray="4 3" />
        <rect x="11" y="11" width="10" height="10" rx="2" stroke="#C47CD6" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="9" cy="10" r="3.5" stroke="#C47CD6" strokeWidth="1.5" />
      <circle cx="23" cy="10" r="3.5" stroke="#6382C4" strokeWidth="1.5" />
      <circle cx="16" cy="23" r="3.5" stroke="#C47CD6" strokeWidth="1.5" />
      <path
        d="M12 11.5L20 11.5M10.5 13L14.5 20M21.5 13L17.5 20"
        stroke="#EBE2ED"
        strokeOpacity="0.7"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export default function HomeView({ portfolio }) {
  const { lang, t } = useLanguage();
  const hero = portfolio?.profile?.content?.hero || {};
  const focusList = portfolio?.profile?.content?.focus || [];
  const featuredProjects = (portfolio?.projects || [])
    .filter((p) => p.is_featured)
    .slice(0, 4);

  return (
    <main className="relative min-h-screen">
      {/* HERO SECTION */}
      <section
        id="hero"
        className="relative pt-28 md:pt-36 pb-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Editorial Typography Column */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg z-10">
            <div className="inline-flex items-center gap-gutter-sm self-start px-3.5 py-1.5 rounded-full bg-eclipse/60 border border-cosmos/40 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-amethyst" aria-hidden="true" />
              <span className="font-label text-label-md text-nebula tracking-wider">
                {lang === "id" ? hero.labels_id : hero.labels_en}
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile sm:text-display-md md:text-display-lg text-comet text-balance">
              {lang === "id" ? hero.headline_id : hero.headline_en}
            </h1>

            <p className="font-headline text-headline-sm text-amethyst text-pretty">
              {lang === "id" ? hero.subhead_id : hero.subhead_en}
            </p>

            <p className="font-body text-body-lg text-nebula max-w-prose text-pretty">
              {lang === "id" ? hero.intro_id : hero.intro_en}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-amethyst text-on-amethyst font-label text-label-lg transition-transform duration-state-change ease-state-change hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-comet"
              >
                <span>{t.cta_projects}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-eclipse/60 text-on-eclipse border border-cosmos/40 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-eclipse hover:border-amethyst/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amethyst"
              >
                <span>{t.cta_journey}</span>
              </Link>
            </div>
          </div>

          {/* Interactive 3D Celestial Sphere & Orbital Rings */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <HeroOrbital dragHint={t.drag_hint} />
          </div>
        </div>
      </section>

      {/* TECHNICAL FOCUS SECTION */}
      <section className="py-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto">
        <MotionReveal className="flex flex-col gap-gutter-sm mb-gutter-xl">
          <span className="font-label text-label-md text-amethyst">{t.focus_eyebrow}</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-comet">
            {t.focus_title}
          </h2>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {focusList.map((item, idx) => (
            <MotionReveal key={item.key} delay={idx * 0.08} className="h-full">
              <TiltCard className="h-full rounded-xl">
                <article className="h-full rounded-xl bg-eclipse/40 border border-cosmos/30 p-gutter-lg flex flex-col gap-gutter-md backdrop-blur-md hover:border-amethyst/50 transition-colors">
                  <div className="w-12 h-12 rounded-lg bg-abyss/80 border border-cosmos/40 flex items-center justify-center">
                    <FocusIcon kind={item.key} />
                  </div>
                  <h3 className="font-title text-title-lg text-comet">
                    {lang === "id" ? item.title_id : item.title_en}
                  </h3>
                  <p className="font-body text-body-md text-nebula text-pretty">
                    {lang === "id" ? item.desc_id : item.desc_en}
                  </p>
                </article>
              </TiltCard>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* FEATURED PROJECTS SHOWCASE */}
      <section className="py-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto">
        <MotionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-amethyst">{t.proj_eyebrow}</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-comet">
              {t.proj_title}
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-amethyst hover:text-comet transition-colors duration-state-change"
          >
            <span>{t.proj_view_all}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {featuredProjects.map((proj, idx) => (
            <MotionReveal key={proj.slug} delay={idx * 0.06} className="h-full">
              <TiltCard className="h-full rounded-xl">
                <article className="h-full rounded-xl bg-surface-container-low/80 border border-cosmos/30 overflow-hidden flex flex-col justify-between transition-colors duration-state-change hover:border-amethyst/60 backdrop-blur-md">
                  <ProjectVisual theme={proj.visual_theme} title={proj.title} />
                  <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-amethyst">
                        {lang === "id" ? proj.category_label_id : proj.category_label_en}
                      </span>
                      <h3 className="font-headline text-headline-sm text-comet">{proj.title}</h3>
                      <p className="font-body text-body-md text-nebula text-pretty">
                        {lang === "id" ? proj.summary_id : proj.summary_en}
                      </p>
                    </div>
                    <div className="pt-gutter-sm flex items-center justify-between gap-gutter-md border-t border-cosmos/20">
                      <span className="font-label text-label-sm text-nebula truncate">
                        {proj.tech_stack?.slice(0, 3).join(" · ")}
                      </span>
                      <Link
                        href={`/projects?open=${proj.slug}`}
                        className="inline-flex items-center gap-1 text-amethyst font-label text-label-lg hover:text-comet transition-colors shrink-0"
                      >
                        <span>{t.inspect}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* CLOSING CTA SECTION */}
      <section className="py-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto">
        <MotionReveal>
          <div className="rounded-xl bg-eclipse/50 border border-amethyst/30 p-gutter-xl md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg backdrop-blur-md">
            <div className="flex flex-col gap-gutter-sm max-w-xl">
              <span className="font-label text-label-md text-amethyst">{t.closing_eyebrow}</span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-comet text-balance">
                {t.closing_headline}
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-amethyst text-on-amethyst font-label text-label-lg transition-transform duration-state-change ease-state-change hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-comet shrink-0"
            >
              <span>{t.closing_cta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </MotionReveal>
      </section>
    </main>
  );
}
