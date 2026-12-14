"use client";

import { useState } from "react";
import { Cloud, Database, Globe, Server, Smartphone, Terminal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SkillsConstellation } from "@/components/three/ThreeSceneMount";
import TiltCard from "@/components/three/TiltCard";
import MotionReveal from "@/components/MotionReveal";

function DomainIcon({ icon }) {
  const cls = "w-5 h-5 text-amethyst";
  if (icon === "terminal") return <Terminal className={cls} aria-hidden="true" />;
  if (icon === "dns") return <Server className={cls} aria-hidden="true" />;
  if (icon === "web") return <Globe className={cls} aria-hidden="true" />;
  if (icon === "smartphone") return <Smartphone className={cls} aria-hidden="true" />;
  if (icon === "database") return <Database className={cls} aria-hidden="true" />;
  return <Cloud className={cls} aria-hidden="true" />;
}

export default function SkillsView({ portfolio }) {
  const { lang, t } = useLanguage();
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const domains = portfolio?.skills || [];

  return (
    <main className="relative min-h-screen pt-28 md:pt-36 pb-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto w-full">
      {/* Header & Interactive 3D Orbital Constellation */}
      <MotionReveal>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center mb-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-amethyst">{t.skills_eyebrow}</span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-comet">
              {t.skills_title}
            </h1>
            <p className="font-body text-body-lg text-nebula max-w-prose text-pretty">
              {t.skills_sub}
            </p>
            <p className="font-label text-label-sm text-cosmos pt-gutter-xs">
              {t.skills_hover_hint}
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <SkillsConstellation
              activeIndex={hoveredIdx}
              domainCount={domains.length || 6}
              label={t.orb_domains}
            />
          </div>
        </section>
      </MotionReveal>

      {/* 6 Technology Domain Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
        {domains.map((domain, idx) => (
          <MotionReveal key={domain.slug} delay={idx * 0.05} className="h-full">
            <TiltCard className="h-full rounded-xl">
              <article
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                className={`h-full rounded-xl bg-eclipse/40 border p-gutter-lg flex flex-col gap-gutter-md backdrop-blur-md transition-colors duration-state-change ${
                  hoveredIdx === idx ? "border-amethyst/80" : "border-cosmos/30 hover:border-amethyst/60"
                }`}
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-md text-amethyst">{domain.code}</span>
                  <DomainIcon icon={domain.icon} />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-sm text-comet">
                    {lang === "id" ? domain.title_id : domain.title_en}
                  </h2>
                  {(domain.description_en || domain.description_id) && (
                    <p className="font-body text-body-sm text-nebula/85">
                      {lang === "id" ? domain.description_id : domain.description_en}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs mt-auto">
                  {(domain.items || []).map((item) => (
                    <span
                      key={item}
                      className="px-3.5 py-1.5 rounded-full bg-abyss/80 border border-cosmos/40 font-label text-label-md text-comet"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            </TiltCard>
          </MotionReveal>
        ))}
      </section>
    </main>
  );
}
