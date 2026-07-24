"use client";

import { PROCESS } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function Process() {
  return (
    <section id="process" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:py-32">
      <Reveal className="mb-14 max-w-2xl">
        <span className="section-label">
          <span className="h-px w-6 bg-teal/60" />
          How we work
        </span>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          A calm, <span className="text-gradient-accent">predictable process.</span>
        </h2>
        <p className="mt-4 text-muted">
          No black boxes. You always know what&apos;s happening, what it costs, and what&apos;s next.
        </p>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-4">
        {PROCESS.map((p, i) => (
          <Reveal key={p.step} delay={i * 0.08} className="relative">
            <div className="card-glow h-full rounded-2xl glass p-6">
              <div className="font-display text-5xl font-semibold text-emerald/25">{p.step}</div>
              <h3 className="mt-3 font-display text-xl font-semibold text-foreground">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
            </div>
            {i < PROCESS.length - 1 && (
              <div className="absolute right-[-0.6rem] top-1/2 hidden h-px w-4 bg-border-strong md:block" />
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
