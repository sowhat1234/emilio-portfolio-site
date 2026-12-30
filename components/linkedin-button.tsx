"use client";

import clsx from "clsx";
import { FaLinkedin } from "react-icons/fa";
import { useLanguage } from "@/context/language-context";
import { LINKEDIN_URL } from "@/lib/content";

export default function LinkedInButton({ size = "lg" }: { size?: "sm" | "lg" }) {
  const { t } = useLanguage();
  return (
    <a
      href={LINKEDIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(
        "inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-linkedin font-semibold text-white transition-colors hover:bg-linkedin-hover",
        size === "sm" ? "gap-2 px-4 py-2.5 text-sm" : "gap-3 px-7 py-4 text-lg"
      )}
    >
      <FaLinkedin aria-hidden className={size === "sm" ? "text-lg" : "text-2xl"} />
      {size === "sm" ? t.linkedinShort : t.linkedinLong}
    </a>
  );
}

export function LinkedInUrl() {
  return (
    <a
      href={LINKEDIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      dir="ltr"
      className="inline-block break-all text-[0.78rem] text-muted underline decoration-line underline-offset-4 hover:text-white sm:text-base"
    >
      {LINKEDIN_URL}
    </a>
  );
}
