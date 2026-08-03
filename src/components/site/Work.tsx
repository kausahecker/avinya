"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

function Shot({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex aspect-[16/10] items-center justify-center rounded-xl border border-line bg-paper">
        <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-faint">
          {project.label}
        </span>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-paper">
      <Image
        src={project.shot}
        alt={`${project.label} — project preview`}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-28 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="label-plain">Sample Work</span>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-ink">
            Recent client work
          </h2>
          <p className="mt-5 leading-relaxed text-ink-soft">
            Design and build engagements across education, music tuition and content — scoped,
            shipped and handed over.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {PROJECTS.map((p, i) => {
            const wide = i === PROJECTS.length - 1 && PROJECTS.length % 2 === 1;
            const Wrapper = p.url ? "a" : "div";

            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
                className={wide ? "md:col-span-2" : undefined}
              >
                <Wrapper
                  {...(p.url
                    ? { href: p.url, target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition-colors hover:border-accent/30 sm:p-6"
                >
                  <Shot project={p} />

                  <div className="mt-6 flex items-start justify-between gap-4">
                    <div>
                      <span className="label-plain">{p.category}</span>
                      <h3 className="mt-2.5 flex items-center gap-1.5 font-display text-xl font-semibold text-ink">
                        {p.label}
                        {p.url && (
                          <ArrowUpRight className="size-4 text-ink-faint transition-colors group-hover:text-accent" />
                        )}
                      </h3>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-ink-faint">{p.year}</span>
                  </div>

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
                </Wrapper>
              </motion.article>
            );
          })}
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
