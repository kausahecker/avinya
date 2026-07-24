"use client";

import { useState, type FormEvent } from "react";
import { Phone, MessageCircle, ArrowRight, Send } from "lucide-react";
import { FOUNDERS, SITE } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

const SERVICE_OPTIONS = [
  "AI Solutions", "SEO & GEO", "Website Building", "UI/UX Design", "Dev Ops",
  "IT Consultancy", "Automation", "Product Engineering", "Software Development", "Not sure yet",
];

export function Contact() {
  const [service, setService] = useState(SERVICE_OPTIONS[0]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const message = String(form.get("message") ?? "");
    const subject = encodeURIComponent(`New project enquiry — ${service}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${message}`
    );
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="relative scroll-mt-24 px-5 py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-[22rem] max-w-3xl rounded-full bg-emerald/[0.05] blur-[130px]"
      />
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="section-label">
            <span className="h-px w-6 bg-teal/60" />
            Contact
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Let&apos;s build <span className="text-gradient-accent">what&apos;s next.</span>
          </h2>
          <p className="mt-4 text-muted">
            Tell us what you&apos;re working on and we&apos;ll get back within a day with ideas and a
            ballpark quote. Prefer to talk? Call or WhatsApp us directly.
          </p>

          <div className="mt-8 space-y-3">
            {FOUNDERS.map((f) => {
              const wa = "https://wa.me/" + f.phone.replace(/[^0-9]/g, "");
              return (
                <div key={f.name} className="glass flex items-center justify-between gap-3 rounded-2xl p-4">
                  <div>
                    <div className="font-medium text-foreground">{f.name}</div>
                    <div className="text-sm text-muted-2">{f.phone}</div>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={f.phoneHref}
                      aria-label={`Call ${f.name}`}
                      className="flex size-10 items-center justify-center rounded-xl bg-card-strong text-teal transition-colors hover:bg-emerald/15"
                    >
                      <Phone className="size-4" />
                    </a>
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${f.name}`}
                      className="flex size-10 items-center justify-center rounded-xl bg-card-strong text-emerald transition-colors hover:bg-emerald/15"
                    >
                      <MessageCircle className="size-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="glass-strong rounded-2xl p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name">
                <input name="name" required placeholder="Your name" className="field" />
              </Field>
              <Field label="Email">
                <input name="email" type="email" required placeholder="you@company.com" className="field" />
              </Field>
            </div>

            <div className="mt-4">
              <label className="mb-2 block text-sm font-medium text-muted">Service you&apos;re interested in</label>
              <div className="flex flex-wrap gap-2">
                {SERVICE_OPTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setService(s)}
                    className={
                      "rounded-full border px-3 py-1.5 text-xs transition-colors " +
                      (service === s
                        ? "border-emerald/50 bg-emerald/15 text-foreground"
                        : "border-border text-muted hover:text-foreground")
                    }
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-2 block text-sm font-medium text-muted">Project details</label>
              <textarea
                name="message"
                rows={4}
                required
                placeholder="What are you trying to build? Any timeline or budget in mind?"
                className="field resize-none"
              />
            </div>

            <button
              type="submit"
              className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.01]"
            >
              <Send className="size-4" />
              Send enquiry
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <p className="mt-3 text-center text-xs text-muted-2">
              This opens your email app with the details filled in.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-muted">{label}</label>
      {children}
    </div>
  );
}
