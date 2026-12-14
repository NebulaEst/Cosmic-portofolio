"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer({ profile }) {
  const { t } = useLanguage();
  const githubUrl = profile?.github_url || "https://github.com/NebulaEst/";
  const linkedinUrl =
    profile?.linkedin_url || "https://www.linkedin.com/in/rafly-alrazaq-518905369";

  return (
    <footer className="border-t border-cosmos/25 bg-abyss/90 backdrop-blur-md py-gutter-xl px-gutter-md md:px-gutter-xl mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs max-w-sm">
          <Link href="/" className="font-display text-title-lg text-comet tracking-tight">
            {profile?.brand || "RAFLY."}
          </Link>
          <p className="font-body text-body-sm text-nebula">{t.footer_bio}</p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-gutter-md">
          <Link href="/" className="font-label text-label-md text-nebula hover:text-comet transition-colors">
            {t.nav_home}
          </Link>
          <Link href="/about" className="font-label text-label-md text-nebula hover:text-comet transition-colors">
            {t.nav_about}
          </Link>
          <Link href="/projects" className="font-label text-label-md text-nebula hover:text-comet transition-colors">
            {t.nav_projects}
          </Link>
          <Link href="/skills" className="font-label text-label-md text-nebula hover:text-comet transition-colors">
            {t.nav_skills}
          </Link>
          <Link href="/contact" className="font-label text-label-md text-nebula hover:text-comet transition-colors">
            {t.nav_contact}
          </Link>
        </nav>

        <div className="flex items-center gap-gutter-md">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-md text-amethyst hover:text-comet transition-colors"
          >
            GitHub
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-md text-nebula hover:text-comet transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-gutter-lg pt-gutter-md border-t border-cosmos/15 flex flex-wrap justify-between items-center gap-gutter-sm">
        <p className="font-label text-label-sm text-nebula/80">{t.footer_copy}</p>
        <span className="font-label text-label-sm text-cosmos">
          {profile?.location || "Bukittinggi, Sumatera Barat"}
        </span>
      </div>
    </footer>
  );
}
