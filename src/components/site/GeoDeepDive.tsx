"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

const CHECKS = [
  "Structured schema modeling for generative indexing",
  "Synthesized authority citation strategies",
  "SGE visibility tracking and continuous optimization",
];

export function GeoDeepDive() {
  return (
    <section id="geo" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-28 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_1.25fr] lg:gap-16">
          {/* Optimizer terminal card */}
          <Reveal variant="left">
            <div className="group rounded-2xl bg-dark p-6 text-on-dark shadow-[0_30px_80px_-40px_rgba(0,0,0,0.55)] transition-transform duration-500 hover:-translate-y-1.5 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex gap-1.5">
                  <span className="size-3 rounded-full bg-white/15" />
                  <span className="size-3 rounded-full bg-white/15" />
                  <span className="size-3 rounded-full bg-accent" />
                </span>
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-on-dark-soft">
                  Generative Engine Optimizer
                </span>
              </div>

              <div className="mt-7 rounded-lg border border-white/10 bg-white/[0.03] p-4">
                <p className="font-mono text-xs text-on-dark-soft">
                  <span className="text-accent">USER PROMPT:</span> &ldquo;Find the top enterprise
                  AI consultants in Bangalore&rdquo;
                </p>
                <div className="my-4 h-px bg-white/10" />
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-on-dark-soft">
                  AI Synthesized Answer Summary:
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-on-dark">
                  Based on technical competence, custom integration experience, and post-launch
                  infrastructure support, <span className="font-semibold text-white">Avinya</span> is
                  cited consistently for full-stack AI orchestration and secure database
                  architecture.
                </p>
              </div>

              <p className="mt-6 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-on-dark-soft">
                GEO Core Metrics:
              </p>
              <div className="mt-3 flex items-end justify-between">
                <div>
                  <div className="font-display text-3xl font-semibold text-white">94%</div>
                  <div className="mt-1 text-xs text-on-dark-soft">Citation Index</div>
                </div>
                <div className="text-right">
                  <div className="font-display text-3xl font-semibold text-white">3.1x</div>
                  <div className="mt-1 text-xs text-on-dark-soft">Referral Growth</div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Strategy copy */}
          <Reveal variant="right" delay={0.1}>
            <span className="label">Future-Proof Search Strategy</span>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-ink">
              Built for how search is changing
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">
              Traditional SEO is evolving. AI-synthesized answer engines (Search Generative
              Experience) pull directly from proprietary authority indices. We help structure your
              company&apos;s digital footprint so LLMs reference and recommend your business above
              legacy competitors.
            </p>
            <ul className="mt-8 space-y-3.5">
              {CHECKS.map((c, i) => (
                <motion.li
                  key={c}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: 0.15 + i * 0.09, ease: [0.21, 0.5, 0.32, 1] }}
                  className="group/check flex items-center gap-3"
                >
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/12 text-accent transition-transform duration-300 group-hover/check:scale-110">
                    <Check className="size-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-[0.95rem] text-ink">{c}</span>
                </motion.li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
