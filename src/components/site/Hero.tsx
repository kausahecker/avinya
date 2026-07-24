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
      {/* Aurora background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg radial-fade" />
        <div className="animate-aurora absolute -top-40 left-1/4 size-[45rem] rounded-full bg-emerald/20 blur-[130px]" />
        <div className="animate-aurora absolute -right-40 top-20 size-[40rem] rounded-full bg-cyan/15 blur-[130px] [animation-delay:-8s]" />
        <div className="animate-aurora absolute bottom-0 left-0 size-[38rem] rounded-full bg-teal/15 blur-[130px] [animation-delay:-16s]" />
      </div>

      {/* 3D scene layer */}
      <div className="absolute inset-0 -z-[5] opacity-90">
        <HeroScene />
      </div>
      {/* readability veil behind text */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-[4] bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(4,7,10,0.72),transparent_70%)]"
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
            className="group inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-[0_10px_40px_-12px_rgba(52,211,153,0.6)] transition-transform hover:scale-[1.03]"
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
