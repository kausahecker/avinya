"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles as SparklesIcon } from "lucide-react";
import { SERVICES, STATS } from "@/lib/data";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
});

const easeOut = [0.21, 0.5, 0.32, 1] as const;

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      {/* Minimal background: fine grid + one very soft emerald wash */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg radial-fade opacity-70" />
        <div className="absolute left-1/2 top-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald/[0.05] blur-[120px]" />
      </div>

      {/* 3D scene layer — refined shapes scattered around the headline */}
      <div className="absolute inset-0 -z-[5]">
        <HeroScene />
      </div>
      {/* subtle vignette so the headline stays crisp over the shapes */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-[4] bg-[radial-gradient(ellipse_48%_42%_at_50%_45%,rgba(5,6,5,0.55),transparent_72%)]"
      />

      <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center px-5 pt-28 pb-16 text-center">
        <motion.a
          href="#work"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="glass mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-muted transition-colors hover:text-foreground"
        >
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-emerald" />
          </span>
          Bangalore-based · building for clients worldwide
        </motion.a>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: easeOut }}
          className="font-display text-[clamp(2.6rem,7vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.03em]"
        >
          <span className="text-gradient">Ideas engineered</span>
          <br />
          <span className="text-foreground">into </span>
          <span className="text-gradient-accent">what&apos;s next.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: easeOut }}
          className="mt-6 max-w-2xl text-balance text-base text-muted sm:text-lg"
        >
          Avinya is an IT services studio for AI, software, design and growth.
          One team, nine services — from a first landing page to a full AI platform.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: easeOut }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.02]"
          >
            Start a project
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#work"
            className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-card-strong"
          >
            <SparklesIcon className="size-4 text-teal" />
            See our work
          </a>
        </motion.div>

        {/* Stats */}
        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: easeOut }}
          className="mt-16 grid w-full max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl glass sm:grid-cols-4"
        >
          {STATS.map((s) => (
            <div key={s.label} className="bg-background/20 px-4 py-5">
              <dt className="font-display text-2xl font-semibold text-gradient-accent">
                {s.value}
              </dt>
              <dd className="mt-1 text-[0.7rem] leading-tight text-muted">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Services marquee */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden border-y border-border bg-background/40 py-3 backdrop-blur-sm">
        <div className="animate-marquee flex w-max gap-8 whitespace-nowrap">
          {[...SERVICES, ...SERVICES].map((s, i) => (
            <span
              key={i}
              className="flex items-center gap-8 font-mono text-xs uppercase tracking-[0.18em] text-muted-2"
            >
              {s.name}
              <span className="text-teal/50">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
