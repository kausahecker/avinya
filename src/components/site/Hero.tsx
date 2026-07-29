"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";

const ease = [0.21, 0.5, 0.32, 1] as const;
const CAPS = ["AI Solutions", "SEO & GEO", "Web Development", "UI/UX", "DevOps", "Automation", "IT Advisory"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 sm:pt-40">
      {/* faint blueprint grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, #000 40%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, #000 40%, transparent 80%)",
        }}
      />

      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="label-plain flex items-center gap-2"
        >
          <span className="size-1.5 rounded-full bg-accent" />
          Technology &amp; Digital Consultancy — Bangalore
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.06, ease }}
          className="mt-7 max-w-4xl font-display text-[clamp(2.5rem,6.4vw,5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink"
        >
          We engineer the systems <span className="text-accent">ambitious businesses</span> run on.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.14, ease }}
          className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-soft"
        >
          A full-stack technology partner for AI solutions, generative search, custom software
          and infrastructure — built to scale, automate, and lead. Based in Bangalore, working
          with teams everywhere.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease }}
          className="mt-9 flex flex-col gap-3 sm:flex-row"
        >
          <a href="#consultation" className="btn-dark justify-center">
            Book a Consultation
            <ArrowUpRight className="size-4" />
          </a>
          <a href="#services" className="btn-ghost justify-center">
            Explore capabilities
            <ArrowDown className="size-4" />
          </a>
        </motion.div>

        {/* capability ticker row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 border-t border-line pt-6"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-faint">
            {CAPS.map((c, i) => (
              <span key={c} className="flex items-center gap-6">
                {c}
                {i < CAPS.length - 1 && <span className="text-accent/60">/</span>}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
