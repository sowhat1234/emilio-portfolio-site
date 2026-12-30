"use client";

import { experimental_useFormStatus as useFormStatus } from "react-dom";
import toast from "react-hot-toast";
import { sendEmail } from "@/actions/sendEmail";
import LinkedInButton, { LinkedInUrl } from "./linkedin-button";
import { useLanguage } from "@/context/language-context";
import { EMAIL, PHONE, PHONE_HREF, SITE_LABEL, SITE_URL } from "@/lib/content";

function SubmitButton() {
  const { pending } = useFormStatus();
  const { t } = useLanguage();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-lg border border-line px-6 py-3 font-medium text-white transition-colors hover:bg-panel disabled:opacity-60"
    >
      {pending ? t.contact.sending : t.contact.submit}
    </button>
  );
}

const field =
  "mt-1 w-full rounded-lg border border-line bg-panel px-4 py-3 text-base text-white";

export default function Contact() {
  const { t } = useLanguage();
  const c = t.contact;
  const rows = [
    { label: c.email, text: EMAIL, href: `mailto:${EMAIL}` },
    { label: c.phone, text: PHONE, href: PHONE_HREF },
    { label: c.portfolio, text: SITE_LABEL, href: SITE_URL },
  ];

  return (
    <section id="contact" className="border-t border-line">
      <div className="wrap grid gap-14 py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="heading">{c.title}</h2>
          <p className="mt-4 text-lg">{c.text}</p>
          <div className="mt-8 flex flex-col items-stretch gap-4 sm:items-start">
            <LinkedInButton />
            <LinkedInUrl />
          </div>
          <dl className="mt-10 space-y-4">
            {rows.map((row) => (
              <div key={row.label}>
                <dt className="text-sm text-muted">{row.label}</dt>
                <dd>
                  <a href={row.href} dir="ltr" className="inline-block break-all text-lg text-white underline decoration-line underline-offset-4 hover:decoration-accent">
                    {row.text}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <form
          className="space-y-4"
          action={async (formData) => {
            try {
              const { error } = await sendEmail(formData);
              if (error) toast.error(c.failure);
              else toast.success(c.success);
            } catch {
              toast.error(c.failure);
            }
          }}
        >
          <h3 className="text-lg font-semibold text-white">{c.formTitle}</h3>
          <label className="block text-sm text-muted">
            {c.formEmail}
            <input className={field} dir="ltr" name="senderEmail" type="email" autoComplete="email" required maxLength={500} />
          </label>
          <label className="block text-sm text-muted">
            {c.formMessage}
            <textarea className={`${field} h-36`} dir="auto" name="message" required maxLength={5000} />
          </label>
          <SubmitButton />
        </form>
      </div>
    </section>
  );
}
