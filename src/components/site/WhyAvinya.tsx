"use client";

import { UserRound, Scaling, Layers, ShieldCheck, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

const CARDS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: UserRound,
    title: "Principal-led delivery",
    body: "You work directly with the architects who build. No account managers, no layers, no handoffs — just the people accountable for your outcome.",
  },
  {
    icon: Scaling,
    title: "Systems that scale",
    body: "We design for growth from day one: clean architecture, automated pipelines, and infrastructure that holds up as your traffic and team expand.",
  },
  {
    icon: Layers,
    title: "Full-stack under one roof",
    body: "AI, custom software, generative search, UI/UX and DevOps from a single team — so nothing falls through the gaps between vendors.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent engagement",
    body: "Clear scope, agreed pricing and visible progress every week. We keep budgets flexible and communication direct — no black boxes.",
  },
];

export function WhyAvinya() {
  return (
    <section id="why" className="scroll-mt-20 border-t border-line bg-paper-2">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-28 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="label-plain">Partner Philosophy</span>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-ink">
            Why Ambitious Teams Work With Us
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {CARDS.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.55,
                delay: (i % 2) * 0.08,
                ease: [0.21, 0.5, 0.32, 1],
              }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className="group flex gap-5 rounded-2xl border border-line bg-card p-7 transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-[0_22px_50px_-28px_rgba(28,38,66,0.45)]"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent transition-transform duration-300 group-hover:scale-110">
                <c.icon className="size-5" strokeWidth={1.7} />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
