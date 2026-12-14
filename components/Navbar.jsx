"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const NAV_ITEMS = [
  { href: "/", key: "nav_home" },
  { href: "/about", key: "nav_about" },
  { href: "/projects", key: "nav_projects" },
  { href: "/skills", key: "nav_skills" },
  { href: "/contact", key: "nav_contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { lang, toggleLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onClickOutside = (e) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target)) {
        const btn = document.getElementById("mobile-menu-btn");
        if (btn && btn.contains(e.target)) return;
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed top-gutter-md md:top-gutter-lg inset-x-0 z-40 px-gutter-md flex justify-center pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto w-full max-w-4xl rounded-full backdrop-blur-md border px-gutter-md md:px-gutter-lg py-2.5 flex items-center justify-between gap-gutter-md transition-colors duration-state-change ${
            scrolled
              ? "bg-abyss/92 border-amethyst/40 shadow-[0_8px_32px_rgba(2,39,59,0.75)]"
              : "bg-abyss/80 border-cosmos/40"
          }`}
        >
          <Link
            href="/"
            className="font-display text-title-lg text-comet tracking-tight flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amethyst rounded-full px-1"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-amethyst" aria-hidden="true" />
            <span>RAFLY.</span>
          </Link>

          <ul className="hidden md:flex items-center gap-gutter-xs">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amethyst ${
                      active
                        ? "bg-eclipse/85 border border-amethyst/50 text-comet"
                        : "text-nebula hover:text-comet hover:bg-eclipse/40 border border-transparent"
                    }`}
                  >
                    {active && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-amethyst"
                        aria-hidden="true"
                      />
                    )}
                    <span>{t[item.key]}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Switch Language"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-eclipse/60 border border-cosmos/40 hover:border-amethyst/70 text-comet font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amethyst"
            >
              <Globe className="w-3.5 h-3.5 text-amethyst" aria-hidden="true" />
              <span>{lang.toUpperCase()}</span>
            </button>

            <button
              id="mobile-menu-btn"
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-eclipse/60 border border-cosmos/40 text-comet hover:border-amethyst/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amethyst"
            >
              {menuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-drawer"
          ref={drawerRef}
          className="fixed top-20 inset-x-gutter-md z-40 md:hidden rounded-xl bg-abyss/95 backdrop-blur-md border border-cosmos/40 p-gutter-md shadow-2xl"
        >
          <ul className="flex flex-col gap-gutter-xs">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-DEFAULT font-label text-label-lg transition-colors ${
                      active
                        ? "bg-eclipse/70 text-comet border border-amethyst/40"
                        : "text-nebula hover:bg-eclipse/40 hover:text-comet"
                    }`}
                  >
                    <span>{t[item.key]}</span>
                    {active && <span className="w-2 h-2 rounded-full bg-amethyst" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
}
