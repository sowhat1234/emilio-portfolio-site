"use client";

import LinkedInButton from "./linkedin-button";
import { useLanguage } from "@/context/language-context";

const sections = ["experience", "about", "skills", "projects", "contact"] as const;

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const next = lang === "en" ? "he" : "en";

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/95">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="whitespace-nowrap font-bold text-white">
          {t.name}
        </a>
        <nav aria-label={t.nav.label} className="hidden gap-6 text-sm text-muted lg:flex">
          {sections.map((id) => (
            <a key={id} href={`#${id}`} className="py-2 transition-colors hover:text-white">
              {t.nav[id]}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            lang={next}
            onClick={() => setLang(next)}
            className="rounded-lg px-3 py-2.5 text-sm font-medium text-white transition-colors hover:bg-panel"
          >
            {next === "he" ? "עברית" : "English"}
          </button>
          <LinkedInButton size="sm" />
        </div>
      </div>
    </header>
  );
}
