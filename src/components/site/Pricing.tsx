"use client";

import { motion } from "framer-motion";
import { Check, Sparkles, Wrench, MessageCircle } from "lucide-react";
import { SERVICES, formatINR } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function Pricing() {
  return (
    <section id="pricing" className="relative scroll-mt-24 px-5 py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/4 -z-10 mx-auto h-[30rem] max-w-4xl rounded-full bg-emerald/10 blur-[120px]"
      />
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="section-label justify-center">
            <span className="h-px w-6 bg-teal/60" />
            Pricing
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            One fixed price to build. <span className="text-gradient-accent">A flexible rate to grow.</span>
          </h2>
          <p className="mt-4 text-muted">
            Every service works the same simple way: a <strong className="text-foreground">fixed price for the job</strong>,
            then an optional <strong className="text-foreground">monthly rate</strong> for maintenance, support and
            improvements. Prices below are starting points from India-market research — and we&apos;re
            always happy to shape a custom quote around your budget.
          </p>
        </Reveal>

        {/* Model explainer */}
        <Reveal className="mb-10 grid gap-4 sm:grid-cols-2">
          <div className="glass flex items-start gap-4 rounded-2xl p-6">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald/15 text-emerald">
              <Sparkles className="size-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold">Fixed price per job</h3>
              <p className="mt-1 text-sm text-muted">
                A single, agreed price to design and deliver the project — scoped upfront, no surprise bills.
              </p>
            </div>
          </div>
          <div className="glass flex items-start gap-4 rounded-2xl p-6">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-teal/15 text-teal">
              <Wrench className="size-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold">Monthly to maintain &amp; grow</h3>
              <p className="mt-1 text-sm text-muted">
                Optional care plan for updates, monitoring, fixes and ongoing improvements — cancel anytime.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Table */}
        <Reveal className="overflow-hidden rounded-2xl glass">
          <div className="hidden grid-cols-12 gap-4 border-b border-border px-6 py-3 font-mono text-[0.7rem] uppercase tracking-wider text-muted-2 sm:grid">
            <div className="col-span-6">Service</div>
            <div className="col-span-3 text-right">From (per job)</div>
            <div className="col-span-3 text-right">Monthly from</div>
          </div>
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="grid grid-cols-2 gap-2 border-b border-border/60 px-6 py-4 transition-colors last:border-0 hover:bg-card sm:grid-cols-12 sm:items-center sm:gap-4"
            >
              <div className="col-span-2 sm:col-span-6">
                <div className="font-medium text-foreground">{s.name}</div>
                <div className="text-xs text-muted-2">{s.tagline}</div>
              </div>
              <div className="col-span-1 sm:col-span-3 sm:text-right">
                <span className="font-mono text-xs text-muted-2 sm:hidden">Per job </span>
                <span className="font-display text-lg font-semibold text-gradient-accent">
                  {formatINR(s.fixedFrom)}
                </span>
              </div>
              <div className="col-span-1 text-right sm:col-span-3">
                <span className="font-mono text-xs text-muted-2 sm:hidden">Monthly </span>
                <span className="font-medium text-foreground">{formatINR(s.monthlyFrom)}</span>
                <span className="text-xs text-muted-2">/mo</span>
              </div>
            </motion.div>
          ))}
        </Reveal>

        {/* Flexible note + CTA */}
        <Reveal className="mt-8 flex flex-col items-center justify-between gap-6 rounded-2xl border border-border-strong bg-gradient-to-br from-emerald/10 to-cyan/5 p-8 text-center sm:flex-row sm:text-left">
          <div>
            <div className="flex items-center justify-center gap-2 sm:justify-start">
              {["Flexible", "Custom quotes", "Startup-friendly"].map((t) => (
                <span key={t} className="flex items-center gap-1 text-sm text-teal">
                  <Check className="size-4" /> {t}
                </span>
              ))}
            </div>
            <p className="mt-3 max-w-xl text-sm text-muted">
              Bootstrapped, on a tight timeline, or need something not listed? Tell us your budget and
              we&apos;ll design a plan that fits — bundle multiple services for better rates.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.03]"
          >
            <MessageCircle className="size-4" />
            Get a custom quote
          </a>
        </Reveal>
      </div>
    </section>
  );
}
