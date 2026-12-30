"use client";

import LinkedInButton, { LinkedInUrl } from "./linkedin-button";
import { useLanguage } from "@/context/language-context";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-line bg-panel">
      <div className="wrap flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-bold text-white">{t.name}</p>
          <LinkedInUrl />
        </div>
        <LinkedInButton size="sm" />
      </div>
    </footer>
  );
}
