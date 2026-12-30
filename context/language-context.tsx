"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { content, type Content, type Lang } from "@/lib/content";

type LanguageContextType = {
  lang: Lang;
  t: Content;
  setLang: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

const isLang = (value: unknown): value is Lang => value === "en" || value === "he";

export default function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // A ?lang=he link wins over the visitor's saved choice.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("lang");
    } catch {}
    if (isLang(fromUrl)) setLangState(fromUrl);
    else if (isLang(saved)) setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem("lang", next);
    } catch {}
  };

  return (
    <LanguageContext.Provider value={{ lang, t: content[lang], setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
