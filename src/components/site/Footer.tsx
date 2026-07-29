import { Logo } from "./Logo";

const CAPABILITIES = ["AI Solutions", "SEO & GEO", "Web Development", "UI/UX Design", "DevOps"];
const CONSULTANCY = ["Automation", "Product Engineering", "IT Advisory", "Contact Us", "Privacy Policy"];

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper-2">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-soft">
              Based in Bangalore. Working with ambitious businesses everywhere. We engineer custom
              technology, SGE strategies, and core AI systems designed to scale.
            </p>
          </div>

          <FooterCol title="Capabilities" items={CAPABILITIES} />
          <FooterCol title="Consultancy" items={CONSULTANCY} />
        </div>

        <div className="mt-14 h-px w-full bg-line" />

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-ink-faint sm:flex-row">
          <p>© 2026 Avinya Technology Pvt. Ltd. All rights reserved.</p>
          <p>Engineered on Lavelle Road, Bangalore.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  const hrefFor = (label: string) =>
    label === "Contact Us" ? "#consultation" : label === "Privacy Policy" ? "#" : "#services";
  return (
    <div>
      <h4 className="label-plain">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {items.map((it) => (
          <li key={it}>
            <a href={hrefFor(it)} className="text-sm text-ink-soft transition-colors hover:text-ink">
              {it}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
