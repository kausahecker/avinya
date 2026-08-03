"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

function Shot({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);

  if (!project.shot || failed) {
    return (
      <div className="flex aspect-[16/10] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-line bg-paper">
        <span className="font-display text-lg font-semibold text-ink-faint">{project.label}</span>
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-faint">
          Preview coming soon
        </span>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-paper">
      {/* Zoom lives on this wrapper: next/image with `fill` manages the img's
          own inline styles, so scaling it directly gets overridden. */}
      <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.08] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
        <Image
          src={project.shot!}
          alt={`${project.label} — project preview`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-top"
          onError={() => setFailed(true)}
        />
      </div>
      {/* subtle wash that lifts on hover, so the zoom reads as intentional */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/12 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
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
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {PROJECTS.map((p, i) => {
            const wide = i === PROJECTS.length - 1 && PROJECTS.length % 2 === 1;
            const Wrapper = p.url ? "a" : "div";

            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.55,
                  delay: (i % 2) * 0.08,
                  ease: [0.21, 0.5, 0.32, 1],
                }}
                whileHover={{ y: -4, transition: { duration: 0.25 } }}
                className={wide ? "md:col-span-2" : undefined}
              >
                <Wrapper
                  {...(p.url
                    ? { href: p.url, target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-[0_22px_50px_-28px_rgba(28,38,66,0.45)] sm:p-6"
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
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-mono text-xs text-ink-faint">{p.year}</span>
                    </div>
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
      </div>
    </section>
  );
}
