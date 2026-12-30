"use client";

import { useLanguage } from "@/context/language-context";

export function Experience() {
  const { t } = useLanguage();
  const job = t.experience;
  return (
    <section id="experience" className="border-t border-line bg-panel">
      <div className="wrap py-16 sm:py-24">
        <h2 className="heading">{job.title}</h2>
        <p className="mt-3 text-lg text-muted">
          {job.role}, {job.location}, <bdi dir="ltr">{job.dates}</bdi>
        </p>
        <dl className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {job.items.map((item) => (
            <div key={item.title}>
              <dt className="text-xl font-semibold text-accent">{item.title}</dt>
              <dd className="mt-2 max-w-[55ch] text-lg leading-relaxed">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="wrap grid gap-6 py-16 sm:py-24 lg:grid-cols-[1fr_2fr]">
      <h2 className="heading">{t.about.title}</h2>
      <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed">
        {t.about.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </section>
  );
}

export function Skills() {
  const { t } = useLanguage();
  return (
    <section id="skills" className="border-t border-line">
      <div className="wrap py-16 sm:py-24">
        <h2 className="heading">{t.skills.title}</h2>
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {t.skills.groups.map((group) => (
            <div key={group.title}>
              <h3 className="font-semibold text-accent">{group.title}</h3>
              <ul className="mt-3 space-y-2 text-lg text-white">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 text-muted">{t.skills.base}</p>
      </div>
    </section>
  );
}

export function Projects() {
  const { t } = useLanguage();
  const { triage, earlier, earlierTitle, title } = t.projects;
  return (
    <section id="projects" className="border-t border-line bg-panel">
      <div className="wrap py-16 sm:py-24">
        <h2 className="heading">{title}</h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <h3 className="flex flex-wrap items-center gap-3 text-2xl font-bold text-white">
              {triage.title}
              <span className="rounded-md border border-accent px-2 py-0.5 text-sm font-medium text-accent">
                {triage.status}
              </span>
            </h3>
            <p className="mt-4 text-lg leading-relaxed">{triage.text}</p>
            <p className="mt-3 text-muted">{triage.note}</p>
          </div>

          <figure>
            <figcaption className="mb-3 text-sm text-muted">{triage.exampleLabel}</figcaption>
            <div className="rounded-2xl border border-line bg-ink p-6 sm:p-8">
              <p className="text-sm text-muted">{triage.ticketLabel}</p>
              <p className="mt-1 text-lg leading-relaxed text-white">{triage.ticket}</p>
              <dl className="mt-6 flex flex-wrap gap-x-12 gap-y-4 border-t border-line pt-5">
                <div>
                  <dt className="text-sm text-muted">{triage.urgencyLabel}</dt>
                  <dd className="font-semibold text-accent">{triage.urgency}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">{triage.categoryLabel}</dt>
                  <dd className="font-semibold text-white">{triage.category}</dd>
                </div>
              </dl>
              <p className="mt-6 text-sm text-muted">{triage.checklistLabel}</p>
              <ol className="mt-2 list-decimal space-y-1.5 ps-5 marker:text-muted">
                {triage.checklist.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </figure>
        </div>

        <h3 className="mt-14 text-sm font-medium text-muted">{earlierTitle}</h3>
        <ul className="mt-3 grid gap-4 text-sm text-muted sm:grid-cols-3">
          {earlier.map((project) => (
            <li key={project.title}>
              <span className="font-medium text-body">{project.title}</span>
              <span className="block">{project.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
