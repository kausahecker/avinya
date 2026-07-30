import { Reveal } from "@/components/ui/Reveal";

export function Intro() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-24 lg:px-10">
        <div className="grid gap-8 md:grid-cols-[220px_1fr] md:gap-16">
          <Reveal>
            <span className="label-plain">Who We Are</span>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-3xl font-display text-[clamp(1.4rem,2.7vw,2.15rem)] font-medium leading-[1.32] tracking-[-0.01em] text-ink">
              Avinya is a full-stack technology and digital consultancy. We engineer excellence
              across <em className="not-italic text-accent">AI Solutions</em>, pioneering{" "}
              <em className="not-italic text-accent">SEO/GEO</em>, bespoke{" "}
              <strong className="font-semibold text-ink">website architectures</strong>, intuitive{" "}
              <strong className="font-semibold text-ink">UI/UX</strong>, robust{" "}
              <strong className="font-semibold text-ink">DevOps pipeline engineering</strong>, and
              high-impact <em className="not-italic text-accent">IT Consultancy</em>. We design
              systems that scale, automate workflows, and empower businesses to lead their
              industries.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
