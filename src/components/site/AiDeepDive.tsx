"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

const CHECKS = [
  "Custom LLM integration and RAG knowledge assistants",
  "Predictive analytics wired into your existing data",
  "Intelligent automation with human handoff built in",
];

export function AiDeepDive() {
  return (
    <section id="ai" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-28 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_minmax(0,1fr)] lg:gap-16">
          {/* Strategy copy */}
          <Reveal variant="left">
            <span className="label">Applied Intelligence</span>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-ink">
              AI that ships, not demos
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">
              Most AI pilots stall between the prototype and production. We design systems around
              your actual data and workflows — retrieval grounded in your documents, evaluation
              before rollout, and the orchestration needed to keep answers accurate as your business
              changes.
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

          {/* Retrieval trace card */}
          <Reveal variant="right" delay={0.1}>
            <div className="group rounded-2xl bg-dark p-6 text-on-dark shadow-[0_30px_80px_-40px_rgba(0,0,0,0.55)] transition-transform duration-500 hover:-translate-y-1.5 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex gap-1.5">
                  <span className="size-3 rounded-full bg-white/15" />
                  <span className="size-3 rounded-full bg-white/15" />
                  <span className="size-3 rounded-full bg-accent" />
                </span>
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-on-dark-soft">
                  Retrieval Agent Trace
                </span>
              </div>

              <div className="mt-7 rounded-lg border border-white/10 bg-white/[0.03] p-4">
                <p className="font-mono text-xs text-on-dark-soft">
                  <span className="text-accent">CUSTOMER:</span> &ldquo;Where is order 48120 and can
                  I still change the address?&rdquo;
                </p>
                <div className="my-4 h-px bg-white/10" />
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-on-dark-soft">
                  Grounded Response:
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-on-dark">
                  Retrieved <span className="font-semibold text-white">order status</span> and{" "}
                  <span className="font-semibold text-white">fulfilment policy</span>. Order ships
                  tomorrow, so the address is still editable for 6 hours — updated and confirmed
                  without a human touching the ticket.
                </p>
              </div>

              <p className="mt-6 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-on-dark-soft">
                Deployment Metrics:
              </p>
              <div className="mt-3 flex items-end justify-between">
                <div>
                  <div className="font-display text-3xl font-semibold text-white">68%</div>
                  <div className="mt-1 text-xs text-on-dark-soft">Tickets Auto-Resolved</div>
                </div>
                <div className="text-right">
                  <div className="font-display text-3xl font-semibold text-white">1.4s</div>
                  <div className="mt-1 text-xs text-on-dark-soft">Median Response</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
