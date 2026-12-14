"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { uiCopy } from "@/lib/i18n";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("rafly_lang");
      if (saved === "en" || saved === "id") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  const setLang = (nextLang) => {
    const normalized = nextLang === "id" ? "id" : "en";
    setLangState(normalized);
    document.documentElement.lang = normalized;
    try {
      window.localStorage.setItem("rafly_lang", normalized);
    } catch {
      // Ignore storage failures
    }
  };

  const toggleLang = () => setLang(lang === "en" ? "id" : "en");

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang,
      t: uiCopy[lang] || uiCopy.en,
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
