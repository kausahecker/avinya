"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const CONTACT_EMAIL = "avinya.solutions.blr@gmail.com";
const SERVICES = [
  "AI Solutions", "SEO & GEO", "Website Development", "UI/UX Design", "DevOps",
  "IT Consultancy", "Automation", "Product Engineering", "Software Development",
];

export function Consultation() {
  const [service, setService] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Technical briefing request — ${service || "General"}`);
    const body = encodeURIComponent(
      `Full Name: ${f.get("name")}\nCompany: ${f.get("company")}\nEmail: ${f.get("email")}\nCore Service Needed: ${service}\n`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="consultation" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-28 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_1.3fr] lg:gap-16">
          {/* Left: pitch + contact */}
          <Reveal>
            <span className="label">Engage With Us</span>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-ink">
              Design Your Next Engineering Phase
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-ink-soft">
              Schedule a 15-minute discovery briefing. Our principal architects will review your
              legacy stack, automation roadmap, and AI implementation strategies.
            </p>

            <dl className="mt-10 space-y-6">
              <div>
                <dt className="label-plain">Phone</dt>
                <dd className="mt-2 space-y-0.5 text-ink">
                  <a href="tel:+917829963553" className="block transition-colors hover:text-accent">+91 78299 63553</a>
                  <a href="tel:+919108938004" className="block transition-colors hover:text-accent">+91 91089 38004</a>
                </dd>
              </div>
              <div>
                <dt className="label-plain">Email</dt>
                <dd className="mt-2">
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-ink transition-colors hover:text-accent">{CONTACT_EMAIL}</a>
                </dd>
              </div>
              <div>
                <dt className="label-plain">Presence</dt>
                <dd className="mt-2 text-ink">Koramangala, Bangalore, India — serving clients worldwide</dd>
              </div>
            </dl>
          </Reveal>

          {/* Right: form card */}
          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="rounded-2xl border border-line bg-card p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-ink">Request Technical Briefing</h3>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="label-plain">Full Name</span>
                  <input name="name" required placeholder="Jane Doe" className="field mt-2" />
                </label>
                <label className="block">
                  <span className="label-plain">Company</span>
                  <input name="company" placeholder="Acme Corp" className="field mt-2" />
                </label>
              </div>

              <label className="mt-5 block">
                <span className="label-plain">Email Address</span>
                <input name="email" type="email" required placeholder="jane@acmecorp.com" className="field mt-2" />
              </label>

              <label className="mt-5 block">
                <span className="label-plain">Core Service Needed</span>
                <div className="relative mt-2">
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    required
                    className="field appearance-none pr-10 text-ink"
                  >
                    <option value="" disabled>Select a capability…</option>
                    {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-faint" />
                </div>
              </label>

              <button type="submit" className="btn-primary mt-7 w-full justify-center">
                Submit Request
                <ArrowUpRight className="size-4" />
              </button>
              <p className="mt-3 text-center text-xs text-ink-faint">Opens your email app with the message pre-filled — just press send.</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
