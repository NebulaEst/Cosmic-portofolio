"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import MotionReveal from "@/components/MotionReveal";
import TiltCard from "@/components/three/TiltCard";
import ProjectVisual from "@/components/ProjectVisual";

const CATEGORIES = [
  { id: "all", key: "cat_all" },
  { id: "backend", key: "cat_backend" },
  { id: "fullstack", key: "cat_fullstack" },
  { id: "frontend", key: "cat_frontend" },
  { id: "mobile", key: "cat_mobile" },
];

export default function ProjectsView({ portfolio }) {
  const { lang, t } = useLanguage();
  const searchParams = useSearchParams();
  const [filter, setFilter] = useState("all");
  const [selectedSlug, setSelectedSlug] = useState(null);

  const projects = portfolio?.projects || [];

  useEffect(() => {
    const openParam = searchParams.get("open");
    if (openParam && projects.some((p) => p.slug === openParam)) {
      setSelectedSlug(openParam);
    }
  }, [searchParams, projects]);

  const filtered = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => p.category === filter);
  }, [projects, filter]);

  const activeProject = useMemo(
    () => projects.find((p) => p.slug === selectedSlug) || null,
    [projects, selectedSlug]
  );

  useEffect(() => {
    if (!activeProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedSlug(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject]);

  return (
    <main className="relative min-h-screen pt-28 md:pt-36 pb-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto w-full">
      {/* Header & Category Filters */}
      <MotionReveal>
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-amethyst">
              {t.proj_archive_eyebrow}
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-comet">
              {t.proj_archive_title}
            </h1>
            <p className="font-body text-body-lg text-nebula text-pretty">
              {t.proj_archive_sub}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Project Categories"
            className="flex flex-wrap items-center gap-gutter-sm"
          >
            {CATEGORIES.map((cat) => {
              const active = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat.id)}
                  className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amethyst ${
                    active
                      ? "bg-amethyst text-on-amethyst"
                      : "bg-eclipse/50 border border-cosmos/40 text-nebula hover:text-comet hover:border-amethyst/60"
                  }`}
                >
                  {t[cat.key]}
                </button>
              );
            })}
          </div>
        </section>
      </MotionReveal>

      {/* Project Gallery Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {filtered.map((proj, idx) => (
          <MotionReveal key={proj.slug} delay={idx * 0.05} className="h-full">
            <TiltCard className="h-full rounded-xl">
              <article className="h-full rounded-xl bg-surface-container-low/80 border border-cosmos/30 overflow-hidden flex flex-col justify-between transition-colors duration-state-change hover:border-amethyst/70 backdrop-blur-md">
                <ProjectVisual theme={proj.visual_theme} title={proj.title} />
                <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-label text-label-md text-amethyst">
                        PROJECT {proj.code} ·{" "}
                        {lang === "id" ? proj.category_label_id : proj.category_label_en}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {proj.is_featured && (
                          <span className="px-2.5 py-0.5 rounded-full bg-amethyst/20 border border-amethyst/60 font-label text-label-sm text-amethyst">
                            {t.featured_badge}
                          </span>
                        )}
                        {proj.badge_label && (
                          <span className="px-2.5 py-0.5 rounded-full bg-eclipse/70 border border-cosmos/40 font-label text-label-sm text-comet">
                            {proj.badge_label}
                          </span>
                        )}
                      </div>
                    </div>

                    <h2 className="font-headline text-headline-md text-comet">{proj.title}</h2>
                    <p className="font-body text-body-md text-nebula text-pretty">
                      {lang === "id" ? proj.summary_id : proj.summary_en}
                    </p>

                    <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                      {(proj.tech_stack || []).map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full bg-eclipse/60 border border-cosmos/30 font-label text-label-sm text-comet"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-gutter-md border-t border-cosmos/20 flex items-center justify-between gap-gutter-md">
                    <button
                      type="button"
                      onClick={() => setSelectedSlug(proj.slug)}
                      className={`inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full font-label text-label-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-comet ${
                        proj.code === "01"
                          ? "bg-amethyst text-on-amethyst hover:opacity-90"
                          : "bg-eclipse/70 border border-amethyst/50 text-comet hover:bg-eclipse"
                      }`}
                    >
                      <span>{proj.code === "01" ? t.btn_inspect : t.btn_details}</span>
                    </button>

                    <a
                      href={proj.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-label text-label-md text-nebula hover:text-comet transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </TiltCard>
          </MotionReveal>
        ))}
      </section>

      {/* Accessible Project Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-abyss/85 backdrop-blur-md p-gutter-md flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedSlug(null);
          }}
        >
          <div className="w-full max-w-2xl rounded-xl bg-eclipse/95 border border-amethyst/45 p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-amethyst">
                  {lang === "id"
                    ? activeProject.category_label_id
                    : activeProject.category_label_en}
                </span>
                <h2
                  id="modal-title"
                  className="font-headline text-headline-lg-mobile md:text-headline-lg text-comet"
                >
                  {activeProject.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSlug(null)}
                aria-label={t.modal_close}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-abyss/70 border border-cosmos/40 text-comet hover:border-amethyst transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amethyst shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-lg overflow-hidden border border-cosmos/30">
              <ProjectVisual theme={activeProject.visual_theme} title={activeProject.title} />
            </div>

            <p className="font-body text-body-md text-nebula text-pretty">
              {lang === "id" ? activeProject.overview_id : activeProject.overview_en}
            </p>

            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-label text-label-md text-amethyst">{t.modal_tech}</h3>
              <div className="flex flex-wrap gap-gutter-xs">
                {(activeProject.tech_stack || []).map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-abyss/70 border border-cosmos/40 font-label text-label-sm text-comet"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-label text-label-md text-amethyst">{t.modal_arch}</h3>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-comet">
                {(lang === "id"
                  ? activeProject.architecture_id
                  : activeProject.architecture_en
                )?.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-amethyst mt-2.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-gutter-sm flex flex-wrap justify-between items-center gap-gutter-md border-t border-cosmos/25">
              <span className="font-label text-label-sm text-nebula">
                {activeProject.repo_name}
              </span>
              <a
                href={activeProject.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-amethyst text-on-amethyst font-label text-label-lg hover:opacity-95 transition-opacity"
              >
                <span>{t.modal_repo}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
