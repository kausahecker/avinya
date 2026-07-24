"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, Globe2 } from "lucide-react";
import { FOUNDERS, SITE } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="section-label">
            <span className="h-px w-6 bg-teal/60" />
            About Avinya
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Two founders.<br />
            <span className="text-gradient-accent">Everything they build, they own.</span>
          </h2>
          <p className="mt-5 text-muted">
            Avinya means &ldquo;innovation&rdquo; and &ldquo;a fresh beginning&rdquo; — and that&apos;s the
            promise. We&apos;re a lean studio based in{" "}
            <strong className="text-foreground">Bangalore, India</strong>, working with founders and
            teams <strong className="text-foreground">anywhere in the world</strong>. No layers, no
            outsourcing — the people you meet are the people who build.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted">
              <MapPin className="size-4 text-teal" /> {SITE.location}
            </span>
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted">
              <Globe2 className="size-4 text-teal" /> Serving clients worldwide
            </span>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {FOUNDERS.map((f, i) => (
            <motion.div
              key={f.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-glow flex flex-col rounded-2xl glass p-6"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald to-cyan font-display text-xl font-bold text-accent-foreground">
                {f.initials}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-foreground">{f.name}</h3>
              <p className="text-sm text-teal">{f.role}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{f.bio}</p>
              <a
                href={f.phoneHref}
                className="mt-4 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-emerald"
              >
                <Phone className="size-4" /> {f.phone}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
