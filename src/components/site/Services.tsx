"use client";

import {
  Brain,
  Search,
  Globe,
  Palette,
  Server,
  Lightbulb,
  Workflow,
  Boxes,
  Code2,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

const ICONS: Record<string, LucideIcon> = {
  Brain,
  Search,
  Globe,
  Palette,
  Server,
  Lightbulb,
  Workflow,
  Boxes,
  Code2,
};

export function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:py-32">
      <Reveal className="mb-14 max-w-2xl">
        <span className="section-label">
          <span className="h-px w-6 bg-teal/60" />
          What we do
        </span>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Nine services. <span className="text-gradient-accent">One accountable team.</span>
        </h2>
        <p className="mt-4 text-muted">
          Whether you need a single site or an end-to-end AI product, you work with the same
          two founders — no account managers, no handoffs.
        </p>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, i) => {
          const Icon = ICONS[service.icon] ?? Boxes;
          return (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.21, 0.5, 0.32, 1] }}
              className="card-glow group relative flex flex-col rounded-2xl glass p-6 transition-colors hover:bg-card-strong"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald/20 to-cyan/10 text-emerald ring-1 ring-inset ring-border-strong">
                  <Icon className="size-6" strokeWidth={1.6} />
                </span>
                <ArrowUpRight className="size-5 text-muted-2 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal" />
              </div>

              <h3 className="font-display text-xl font-semibold text-foreground">{service.name}</h3>
              <p className="mt-1 text-sm font-medium text-teal">{service.tagline}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{service.description}</p>

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {service.deliverables.map((d) => (
                  <li
                    key={d}
                    className="rounded-full border border-border bg-background/30 px-2.5 py-1 text-[0.7rem] text-muted-2"
                  >
                    {d}
                  </li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
