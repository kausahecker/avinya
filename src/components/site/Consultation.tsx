"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const CONTACT_EMAIL = "avinya.solutions.blr@gmail.com";
const SERVICES = [
  "AI Solutions", "SEO & GEO", "Website Development", "UI/UX Design", "DevOps",
  "IT Consultancy", "Automation", "Product Engineering", "Software Development",
];

type Status = "idle" | "sending" | "sent" | "error";

export function Consultation() {
  const [service, setService] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const f = new FormData(form);
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"),
          company: f.get("company"),
          email: f.get("email"),
          service,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("sent");
      form.reset();
      setService("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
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

              <button
                type="submit"
                disabled={status === "sending" || status === "sent"}
                className="btn-primary mt-7 w-full justify-center disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "sending" ? "Sending…" : status === "sent" ? "Request Sent" : "Submit Request"}
                {status !== "sent" && <ArrowUpRight className="size-4" />}
              </button>

              {status === "sent" ? (
                <p className="mt-3 text-center text-xs text-accent">
                  Thanks — your request is on its way. We&apos;ll be in touch shortly.
                </p>
              ) : status === "error" ? (
                <p className="mt-3 text-center text-xs text-red-600">
                  {errorMsg} You can also email us at{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>.
                </p>
              ) : (
                <p className="mt-3 text-center text-xs text-ink-faint">
                  Sends straight to our inbox — no email app needed.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
