"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function Work() {
  return (
    <section id="work" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-28 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="label-plain">Sample Work</span>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-ink">
            Problems we&apos;ve engineered around
          </h2>
          <p className="mt-5 leading-relaxed text-ink-soft">
            A selection of builds across AI, commerce, search and infrastructure — each one scoped,
            shipped and measured.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
              className={`group flex flex-col rounded-2xl border border-line bg-card p-7 transition-colors hover:border-accent/30${
                i === PROJECTS.length - 1 && PROJECTS.length % 2 === 1 ? " md:col-span-2" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="label-plain">{p.category}</span>
                  <h3 className="mt-2.5 font-display text-xl font-semibold text-ink">{p.label}</h3>
                </div>
                <span className="shrink-0 font-mono text-xs text-ink-faint">{p.year}</span>
              </div>

              <p className="mt-1.5 text-sm text-ink-faint">{p.client}</p>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">{p.summary}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-line bg-paper px-3 py-1 font-mono text-[0.68rem] tracking-[0.04em] text-ink-soft"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <a href="#consultation" className="btn-primary">
            Start a Project
            <ArrowUpRight className="size-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
