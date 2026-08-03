"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

const CHECKS = [
  "Web, mobile and SaaS platforms built to spec",
  "Internal tools that replace spreadsheet workflows",
  "Tested, documented and deployed — not handed over raw",
];

export function SoftwareDeepDive() {
  return (
    <section id="software" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-28 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_1.25fr] lg:gap-16">
          {/* Pipeline card */}
          <Reveal variant="left">
            <div className="group rounded-2xl bg-dark p-6 text-on-dark shadow-[0_30px_80px_-40px_rgba(0,0,0,0.55)] transition-transform duration-500 hover:-translate-y-1.5 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex gap-1.5">
                  <span className="size-3 rounded-full bg-white/15" />
                  <span className="size-3 rounded-full bg-white/15" />
                  <span className="size-3 rounded-full bg-accent" />
                </span>
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-on-dark-soft">
                  Delivery Pipeline
                </span>
              </div>

              <div className="mt-7 rounded-lg border border-white/10 bg-white/[0.03] p-4">
                <p className="font-mono text-xs text-on-dark-soft">
                  <span className="text-accent">RELEASE:</span> v2.4.0 — checkout rebuild
                </p>
                <div className="my-4 h-px bg-white/10" />
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-on-dark-soft">
                  Stage Summary:
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-on-dark">
                  Typecheck, unit and end-to-end suites green. Preview reviewed and approved, then{" "}
                  <span className="font-semibold text-white">promoted to production</span> behind a
                  feature flag with one-command rollback.
                </p>
              </div>

              <p className="mt-6 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-on-dark-soft">
                Engineering Metrics:
              </p>
              <div className="mt-3 flex items-end justify-between">
                <div>
                  <div className="font-display text-3xl font-semibold text-white">99.9%</div>
                  <div className="mt-1 text-xs text-on-dark-soft">Uptime Target</div>
                </div>
                <div className="text-right">
                  <div className="font-display text-3xl font-semibold text-white">2wk</div>
                  <div className="mt-1 text-xs text-on-dark-soft">To First Release</div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Strategy copy */}
          <Reveal variant="right" delay={0.1}>
            <span className="label">Custom Software Engineering</span>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-ink">
              Software built to fit your business
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">
              Off-the-shelf tools force your process to bend around their assumptions. We build the
              application your operation actually needs — requirements gathered properly, code
              written to be maintained by whoever comes next, and a deployment pipeline you can
              release without us.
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
