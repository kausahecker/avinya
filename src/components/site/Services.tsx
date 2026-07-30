"use client";

import {
  Brain, Search, Globe, Palette, Server, Lightbulb, Workflow, Boxes, Code2,
  ArrowUpRight, type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

type Offering = { icon: LucideIcon; name: string; desc: string };

const OFFERINGS: Offering[] = [
  { icon: Brain, name: "AI Solutions", desc: "Custom LLM integrations, predictive model pipeline assembly, and generative AI systems designed to solve operational bottlenecks." },
  { icon: Search, name: "SEO & GEO", desc: "Generative Engine Optimization to prepare your company for AI-synthesized search models (SGE, Perplexity, Gemini)." },
  { icon: Globe, name: "Website Building", desc: "Ultra-performant, secure, and visually commanding web applications built with modern frontend frameworks." },
  { icon: Palette, name: "UI/UX Design", desc: "User-centric visual strategies that blend aesthetic prestige with seamless conversion architecture." },
  { icon: Server, name: "DevOps", desc: "Scalable continuous integration/deployment pipelines and automated cloud infrastructure management." },
  { icon: Lightbulb, name: "IT Consultancy", desc: "Technical system audits, risk mitigation structures, and digital transformation roadmapping for legacy companies." },
  { icon: Workflow, name: "Automation", desc: "Workflow streamlining and robotic process automation that replaces human data-entry latency with instant execution." },
  { icon: Boxes, name: "Product Engineering", desc: "Architecting software from raw concept to finished product with strict code stewardship." },
  { icon: Code2, name: "Software Development", desc: "Reliable, clean-code database architectures, API integrations, and backend platforms designed for infinite load." },
];

function CircuitBg() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full text-[#7a8397]"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="avinya-circuit" width="160" height="160" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1.1" opacity="0.5">
            <path d="M0 40 H50 V95 H110 V25 H160" />
            <path d="M30 160 V110 H80 V55 H130 V0" />
            <path d="M0 130 H40 V160" />
            <path d="M160 70 H120 V130" />
          </g>
          <g fill="currentColor" opacity="0.55">
            <circle cx="50" cy="40" r="3.2" />
            <circle cx="110" cy="95" r="3.2" />
            <circle cx="80" cy="110" r="3.2" />
            <circle cx="130" cy="55" r="3.2" />
            <circle cx="120" cy="70" r="3.2" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#avinya-circuit)" opacity="0.28" />
    </svg>
  );
}

export function Services() {
  return (
    <section
      id="services"
      className="relative scroll-mt-20 overflow-hidden border-t border-line"
      style={{ background: "linear-gradient(180deg, #d0d3dc 0%, #c6cad6 100%)" }}
    >
      <CircuitBg />

      <div className="relative mx-auto max-w-[1200px] px-6 py-20 sm:py-24 lg:px-10">
        <Reveal className="mx-auto max-w-4xl text-center">
          <span className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">
            Engineering Capabilities
          </span>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-bold tracking-[-0.02em] text-ink">
            Bespoke Technical Offerings
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {OFFERINGS.map((o, i) => (
            <motion.article
              key={o.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
              className="group relative rounded-2xl border border-white/50 bg-white/25 p-6 backdrop-blur-md transition-colors hover:bg-white/40"
            >
              <div className="flex items-start justify-between">
                <span className="flex size-10 items-center justify-center rounded-xl bg-amber/15 text-amber ring-1 ring-inset ring-amber/25">
                  <o.icon className="size-5" strokeWidth={1.7} />
                </span>
                <ArrowUpRight className="size-4 text-amber/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>

              <h3 className="mt-5 font-display text-lg font-semibold text-ink">{o.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{o.desc}</p>
            </motion.article>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-12 flex justify-center">
          <a
            href="#consultation"
            className="inline-flex items-center gap-2 rounded-lg border border-white/60 bg-white/70 px-6 py-3 text-sm font-medium text-ink backdrop-blur-sm transition-colors hover:bg-white"
          >
            Explore Our Services
            <ArrowUpRight className="size-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
