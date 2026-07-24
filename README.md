# Avinya — IT Services Studio

Marketing site & portfolio for **Avinya**, a Bangalore-based IT services studio
serving clients worldwide. Founders: **Kaushik** & **Amala Roy**.

## Services

AI Solutions · SEO & GEO · Website Building · UI/UX Design · Dev Ops ·
IT Consultancy · Automation · Product Engineering · Software Development

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** — dark "aurora tech" theme (emerald + teal)
- **React Three Fiber** + **drei** — animated 3D hero
- **Framer Motion** — scroll & entrance animations
- **lucide-react** — icons

## Highlights

- Animated 3D aurora orb on the landing hero (WebGL, lazy-loaded).
- An interactive **VS Code–style "Our Work"** section — browse projects like
  files in an editor. Edit `src/lib/data.ts` (`PROJECTS`) to swap in real work.
- Transparent pricing: a fixed price per job + an optional monthly care plan,
  with a clear "flexible / custom quotes" note.
- SEO & GEO ready: rich metadata, JSON-LD `ProfessionalService`, `sitemap.xml`,
  `robots.txt` — targeted to Bangalore while highlighting worldwide delivery.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Editing content

All copy lives in [`src/lib/data.ts`](src/lib/data.ts):

- `SERVICES` — service descriptions, deliverables and starting prices
- `PROJECTS` — the "Our Work" VS Code entries (folders, files, code, READMEs)
- `FOUNDERS`, `SITE`, `PROCESS`, `STATS` — everything else

---

Designed & built in Bangalore, India.
