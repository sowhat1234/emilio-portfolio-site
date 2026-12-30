"use client";

import { Fragment } from "react";
import Image from "next/image";
import { HiDownload } from "react-icons/hi";
import LinkedInButton, { LinkedInUrl } from "./linkedin-button";
import { useLanguage } from "@/context/language-context";
import { CV_PATH } from "@/lib/content";
import portrait from "@/public/Emilio_portfolio.jpeg";

export default function Hero() {
  const { t } = useLanguage();
  const job = t.experience;

  return (
    <section id="top" className="wrap grid items-center gap-12 py-12 sm:py-20 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
      <div>
        <h1 className="flex items-center gap-4">
          <Image
            src={portrait}
            alt={t.portraitAlt}
            width={160}
            height={160}
            priority
            className="h-16 w-16 shrink-0 rounded-full object-cover sm:h-20 sm:w-20"
          />
          <span>
            <span className="block text-xl font-bold text-white">{t.name}</span>
            <span className="mt-1 block text-sm leading-relaxed text-muted sm:text-base">
              {t.headline.split(" | ").map((part, i) => (
                <Fragment key={part}>
                  {i > 0 && " | "}
                  <bdi>{part}</bdi>
                </Fragment>
              ))}
            </span>
          </span>
        </h1>

        <p className="mt-8 text-[2.6rem] font-bold leading-[1.05] text-white sm:text-6xl xl:text-7xl">
          {t.tagline[0]} <span className="block text-accent">{t.tagline[1]}</span>
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <LinkedInButton />
          <a
            href={CV_PATH}
            download
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-line px-6 py-4 font-medium text-white transition-colors hover:bg-panel"
          >
            <HiDownload aria-hidden className="text-xl" />
            {t.downloadCv}
          </a>
        </div>
        <div className="mt-4">
          <LinkedInUrl />
        </div>
      </div>

      <div className="rounded-2xl bg-accent p-7 text-ink sm:p-9">
        <p className="text-3xl font-bold sm:text-4xl">{job.company}</p>
        <p className="mt-2 text-lg font-medium">{job.role}</p>
        <p>
          {job.location}, <bdi dir="ltr">{job.dates}</bdi>
        </p>
        <ul className="mt-6 divide-y divide-ink/20 border-t border-ink/20 font-medium">
          {job.items.map((item) => (
            <li key={item.short} className="py-3">
              {item.short}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
