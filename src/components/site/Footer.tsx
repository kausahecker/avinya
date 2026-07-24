import { SERVICES, FOUNDERS, SITE } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative border-t border-border px-5 pt-16 pb-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
                <defs>
                  <linearGradient id="footer-logo" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#6ee7b7" />
                    <stop offset="0.5" stopColor="#2dd4bf" />
                    <stop offset="1" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
                <path d="M16 3 L28 27 H21.5 L16 14.5 L10.5 27 H4 Z" fill="url(#footer-logo)" />
                <circle cx="16" cy="22" r="2.4" fill="#04070a" />
              </svg>
              <span className="font-display text-lg font-semibold">Avinya</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted">{SITE.description}</p>
            <p className="mt-4 text-sm text-muted-2">
              {SITE.location} · Serving worldwide
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-2">Services</h4>
            <ul className="mt-4 space-y-2">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="text-sm text-muted transition-colors hover:text-foreground">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-2">Get in touch</h4>
            <ul className="mt-4 space-y-2">
              {FOUNDERS.map((f) => (
                <li key={f.name}>
                  <a href={f.phoneHref} className="text-sm text-muted transition-colors hover:text-foreground">
                    {f.name} · {f.phone}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="text-sm text-teal transition-colors hover:text-emerald">
                  Start a project →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-2 sm:flex-row">
          <p>© {new Date().getFullYear()} Avinya. All rights reserved.</p>
          <p>Designed &amp; built in Bangalore, India.</p>
        </div>
      </div>
    </footer>
  );
}
