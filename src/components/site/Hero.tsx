"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const ease = [0.21, 0.5, 0.32, 1] as const;

/**
 * Drop the hero background image here when ready.
 * Put the file in /public (e.g. "/hero-bg.jpg") and set HERO_BG to its path.
 * While empty, a dark placeholder gradient is shown.
 */
const HERO_BG = "";

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-dark">
      {/* Background image slot (empty for now) + placeholder gradient */}
      <div aria-hidden className="absolute inset-0 -z-20">
        {HERO_BG ? (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${HERO_BG})` }}
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_75%_15%,#22315a_0%,#0d1424_45%,#080a12_100%)]" />
        )}
      </div>

      {/* Legibility scrim: darken the left where the text sits */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(6,8,14,0.92)_0%,rgba(6,8,14,0.7)_38%,rgba(6,8,14,0.15)_70%,transparent_100%)]"
      />
      {/* faint grid texture */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 60% 80% at 30% 50%, #000 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 60% 80% at 30% 50%, #000 30%, transparent 75%)",
        }}
      />

      <div className="mx-auto w-full max-w-[1200px] px-6 pt-28 pb-16 lg:px-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="flex items-center gap-2 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-accent"
          >
            <span className="text-[0.55rem]">◆</span>
            Bangalore&apos;s Premier Tech &amp; AI Architects
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease }}
            className="mt-5 max-w-[54rem] font-display text-[clamp(2.2rem,4.7vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.02em] text-white"
          >
            Technology That Moves{" "}
            <br className="hidden md:block" />
            Your Business Forward
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease }}
            className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-white/70"
          >
            We help ambitious companies design, build, and scale custom software systems, advanced
            AI engines, and forward-looking digital strategies. Based in the heart of Bangalore,
            engineered for the global frontier.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a href="#consultation" className="btn-primary justify-center">
              Book a Consultation
              <ArrowUpRight className="size-4" />
            </a>
            <a href="#services" className="btn-outline-light justify-center">
              Explore Our Services
              <ArrowRight className="size-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
