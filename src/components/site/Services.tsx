"use client";

import {
  Brain, Search, Globe, Palette, Server, Lightbulb, Workflow, Boxes, Code2,
  ArrowUpRight, type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

const ICONS: Record<string, LucideIcon> = {
  Brain, Search, Globe, Palette, Server, Lightbulb, Workflow, Boxes, Code2,
};

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-t border-line bg-paper-2">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-28 lg:px-10">
        <Reveal className="max-w-2xl">
          <span className="label">Capabilities</span>
          <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-ink">
            Full-stack engineering, end to end.
          </h2>
          <p className="mt-4 text-ink-soft">
            Nine capabilities, one accountable team — from a first landing page to a
            production AI platform.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon] ?? Boxes;
            return (
              <motion.article
                key={s.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
                className="group relative flex flex-col bg-card p-7 transition-colors hover:bg-paper-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-ink-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <ArrowUpRight className="size-4 text-ink-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </div>

                <Icon className="mt-8 size-6 text-accent" strokeWidth={1.6} />
                <h3 className="mt-4 font-display text-xl font-semibold text-ink">{s.name}</h3>
                <p className="mt-1.5 text-sm font-medium text-accent-ink">{s.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
