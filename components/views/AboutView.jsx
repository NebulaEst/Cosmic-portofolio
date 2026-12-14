"use client";

import { Code2, Compass, Layers, Network, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import MotionReveal from "@/components/MotionReveal";
import TiltCard from "@/components/three/TiltCard";

function PhilosophyIcon({ name }) {
  const cls = "w-5 h-5 text-amethyst shrink-0";
  if (name === "code") return <Code2 className={cls} aria-hidden="true" />;
  if (name === "architecture") return <Layers className={cls} aria-hidden="true" />;
  if (name === "explore") return <Compass className={cls} aria-hidden="true" />;
  if (name === "hub") return <Network className={cls} aria-hidden="true" />;
  return <Users className={cls} aria-hidden="true" />;
}

export default function AboutView({ portfolio }) {
  const { lang, t } = useLanguage();
  const about = portfolio?.profile?.content?.about || {};
  const paragraphs = lang === "id" ? about.paragraphs_id || [] : about.paragraphs_en || [];
  const eduTimeline =
    about.education_timeline ||
    (about.education
      ? [
          {
            stage: "01",
            level_en: about.education.degree_en,
            level_id: about.education.degree_id,
            period_en: about.education.year_en,
            period_id: about.education.year_id,
            institution_en: about.education.institution,
            institution_id: about.education.institution,
            current: true,
          },
        ]
      : []);
  const interests = about.interests || [];
  const philosophy = about.philosophy || [];
  const languages = about.languages || [];

  return (
    <main className="relative min-h-screen pt-28 md:pt-36 pb-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto w-full">
      {/* Editorial Introduction */}
      <MotionReveal>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start pb-section border-b border-cosmos/25">
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-amethyst">{t.about_eyebrow}</span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-comet text-balance">
              {lang === "id" ? about.title_id : about.title_en}
            </h1>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            {paragraphs.map((text, index) => (
              <p
                key={index}
                className={`font-body text-body-lg max-w-prose text-pretty ${
                  index === 0 ? "text-comet" : "text-nebula"
                }`}
              >
                {text}
              </p>
            ))}
          </div>
        </section>
      </MotionReveal>

      {/* Education Timeline */}
      <MotionReveal delay={0.05}>
        <section className="py-section border-b border-cosmos/25">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-4 flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-amethyst">{t.edu_eyebrow}</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-comet">
                {t.edu_title}
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="relative pl-gutter-lg border-l border-amethyst/40 flex flex-col gap-gutter-md">
                {eduTimeline.map((edu) => (
                  <div key={edu.stage} className="relative">
                    <span
                      className={`absolute -left-[31px] top-6 w-3 h-3 rounded-full ${
                        edu.current
                          ? "bg-amethyst ring-4 ring-amethyst/25"
                          : "bg-cosmos/80 border border-comet/40"
                      }`}
                      aria-hidden="true"
                    />
                    <TiltCard className="rounded-xl">
                      <article
                        className={`rounded-xl border p-gutter-lg flex flex-col gap-gutter-xs backdrop-blur-md transition-colors ${
                          edu.current
                            ? "bg-eclipse/55 border-amethyst/50"
                            : "bg-eclipse/35 border-cosmos/30 hover:border-cosmos/60"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                          <span className="font-label text-label-md text-amethyst">
                            {edu.stage} · {lang === "id" ? edu.period_id : edu.period_en}
                          </span>
                        </div>
                        <h3 className="font-headline text-headline-sm text-comet">
                          {lang === "id" ? edu.level_id : edu.level_en}
                        </h3>
                        <p className="font-body text-body-md text-nebula">
                          {lang === "id" ? edu.institution_id : edu.institution_en}
                        </p>
                      </article>
                    </TiltCard>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* Technical Interests & Personal Philosophy */}
      <MotionReveal delay={0.08}>
        <section className="py-section border-b border-cosmos/25">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
            <TiltCard className="rounded-xl h-full">
              <div className="h-full rounded-xl bg-surface-container-low/75 border border-cosmos/30 p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg backdrop-blur-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-amethyst">{t.int_eyebrow}</span>
                  <h2 className="font-headline text-headline-md text-comet">{t.int_title}</h2>
                </div>
                <ul className="flex flex-col gap-gutter-md">
                  {interests.map((item, idx) => (
                    <li
                      key={item.en}
                      className="flex items-center gap-gutter-md text-comet font-body text-body-lg"
                    >
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          idx % 2 === 0 ? "bg-amethyst" : "bg-cosmos"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{lang === "id" ? item.id : item.en}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>

            <TiltCard className="rounded-xl h-full">
              <div className="h-full rounded-xl bg-eclipse/40 border border-cosmos/30 p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg backdrop-blur-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-amethyst">{t.phil_eyebrow}</span>
                  <h2 className="font-headline text-headline-md text-comet">{t.phil_title}</h2>
                </div>
                <ul className="flex flex-col gap-gutter-md">
                  {philosophy.map((item) => (
                    <li
                      key={item.en}
                      className="flex items-center gap-gutter-md text-nebula font-body text-body-lg"
                    >
                      <PhilosophyIcon name={item.icon} />
                      <span>{lang === "id" ? item.id : item.en}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </div>
        </section>
      </MotionReveal>

      {/* Languages Constellation */}
      <MotionReveal delay={0.1}>
        <section className="pt-section">
          <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
            <span className="font-label text-label-md text-amethyst">{t.lang_eyebrow}</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-comet">
              {t.lang_title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-stretch">
            {languages.map((item) => (
              <TiltCard key={item.code} className="rounded-lg h-full">
                <article className="h-full rounded-lg bg-eclipse/45 border border-cosmos/30 p-gutter-lg flex flex-col justify-between gap-gutter-sm backdrop-blur-md hover:border-amethyst/50 transition-colors">
                  <span className="font-label text-label-md text-amethyst">{item.code}</span>
                  <h3 className="font-title text-title-lg text-comet">
                    {lang === "id" ? item.name_id : item.name_en}
                  </h3>
                  <span className="font-body text-body-sm text-nebula">
                    {lang === "id" ? item.level_id : item.level_en}
                  </span>
                </article>
              </TiltCard>
            ))}
          </div>
        </section>
      </MotionReveal>
    </main>
  );
}
