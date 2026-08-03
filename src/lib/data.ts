export const SITE = {
  name: "Avinya",
  tagline: "New beginnings, engineered.",
  domain: "https://avinya-studio.vercel.app",
  email: "avinya.solutions.blr@gmail.com",
  location: "Bangalore, India",
  areaServed: "Worldwide",
  description:
    "Avinya is a Bangalore-based IT services studio building AI solutions, software, websites and growth systems for clients across the world.",
};

export const FOUNDERS = [
  {
    name: "Kaushik",
    role: "Co-founder · Engineering & Product",
    phone: "+91 78299 63553",
    phoneHref: "tel:+917829963553",
    initials: "K",
    bio: "Leads product engineering, AI systems and delivery — turning fuzzy ideas into shipped, scalable software.",
  },
  {
    name: "Amala Roy",
    role: "Co-founder · Design & Growth",
    phone: "+91 91089 38004",
    phoneHref: "tel:+919108938004",
    initials: "AR",
    bio: "Leads UI/UX, brand and growth — making sure everything we ship is usable, beautiful and gets found.",
  },
];

export type Service = {
  id: string;
  icon: string;
  name: string;
  tagline: string;
  description: string;
  deliverables: string[];
  fixedFrom: number;
  monthlyFrom: number;
};

export const SERVICES: Service[] = [
  {
    id: "ai-solutions",
    icon: "Brain",
    name: "AI Solutions",
    tagline: "Intelligence, tailored to your business.",
    description:
      "Designing and implementing artificial intelligence tools tailored to business needs — from chatbots and predictive analytics to custom LLM integrations and intelligent automation. Focused on helping businesses leverage AI to improve efficiency, decision-making, and customer experience.",
    deliverables: ["Custom LLM & chatbots", "Predictive analytics", "RAG & knowledge assistants", "Intelligent automation"],
    fixedFrom: 20000,
    monthlyFrom: 6000,
  },
  {
    id: "seo-geo",
    icon: "Search",
    name: "SEO & GEO",
    tagline: "Get found on Google and in AI answers.",
    description:
      "Search Engine Optimization (SEO) improves visibility on traditional search engines like Google through keyword strategy, content optimization, and technical fixes. Generative Engine Optimization (GEO) is the newer discipline of optimizing content to appear in AI-generated answers (ChatGPT, Perplexity, Google AI Overviews, etc.). Together, they ensure discoverability across both classic and AI-driven search.",
    deliverables: ["Technical SEO audits", "Keyword & content strategy", "GEO / AI-answer optimization", "Local SEO (Bangalore & beyond)"],
    fixedFrom: 6000,
    monthlyFrom: 5000,
  },
  {
    id: "website-building",
    icon: "Globe",
    name: "Website Building",
    tagline: "From landing page to full platform.",
    description:
      "End-to-end website creation — from simple landing pages to complex, multi-page sites. Covers everything from initial build to CMS setup (WordPress, Webflow, custom stacks), ensuring sites are responsive, fast, and functional.",
    deliverables: ["Landing pages & marketing sites", "CMS setup (WordPress / Webflow)", "Custom stacks & headless", "Responsive & fast by default"],
    fixedFrom: 8000,
    monthlyFrom: 1200,
  },
  {
    id: "ui-ux-design",
    icon: "Palette",
    name: "UI/UX Design",
    tagline: "Interfaces people love to use.",
    description:
      "Designing intuitive, user-centered interfaces and experiences for websites, apps, and digital products. Includes wireframing, prototyping, user research, and visual design to ensure products are both usable and aesthetically compelling.",
    deliverables: ["User research & wireframes", "Interactive prototypes", "Design systems", "Visual & interaction design"],
    fixedFrom: 8000,
    monthlyFrom: 4000,
  },
  {
    id: "dev-ops",
    icon: "Server",
    name: "Dev Ops",
    tagline: "Ship faster, break less.",
    description:
      "Streamlining the software development lifecycle through CI/CD pipelines, infrastructure automation, cloud deployment, and monitoring. Bridges development and operations to enable faster, more reliable releases and system stability.",
    deliverables: ["CI/CD pipelines", "Infrastructure as code", "Cloud deployment", "Monitoring & alerting"],
    fixedFrom: 12000,
    monthlyFrom: 5000,
  },
  {
    id: "it-consultancy",
    icon: "Lightbulb",
    name: "IT Consultancy",
    tagline: "Technology decisions, de-risked.",
    description:
      "Strategic advisory services helping businesses make informed decisions about technology infrastructure, software selection, digital transformation, and IT roadmaps. Focused on aligning tech investments with business goals.",
    deliverables: ["Tech stack & tooling advice", "Digital transformation", "IT roadmaps", "Vendor & software selection"],
    fixedFrom: 6000,
    monthlyFrom: 4000,
  },
  {
    id: "automation",
    icon: "Workflow",
    name: "Automation",
    tagline: "Kill the busywork.",
    description:
      "Building workflows and systems that eliminate repetitive manual tasks — using tools like Zapier, Make, or custom scripts — to save time, reduce errors, and increase operational efficiency across business processes.",
    deliverables: ["Zapier / Make workflows", "Custom automation scripts", "Data & ops pipelines", "Integrations across tools"],
    fixedFrom: 5000,
    monthlyFrom: 2000,
  },
  {
    id: "product-engineering",
    icon: "Boxes",
    name: "Product Engineering",
    tagline: "Build products, not one-off features.",
    description:
      "Full-cycle technical development of digital products, from architecture and backend systems to frontend implementation. Focused on building scalable, maintainable products rather than one-off features — often overlapping with software development but with a stronger product/roadmap lens.",
    deliverables: ["Architecture & system design", "Backend & frontend build", "Scalable, maintainable code", "Product roadmap partnership"],
    fixedFrom: 35000,
    monthlyFrom: 10000,
  },
  {
    id: "software-development",
    icon: "Code2",
    name: "Software Development",
    tagline: "Custom software, built to fit.",
    description:
      "Custom software builds tailored to specific business requirements — web applications, mobile apps, internal tools, or SaaS platforms. Covers the full development process: requirements gathering, coding, testing, and deployment.",
    deliverables: ["Web & mobile apps", "Internal tools", "SaaS platforms", "Testing & deployment"],
    fixedFrom: 20000,
    monthlyFrom: 5000,
  },
];

export const STATS = [
  { value: "9", label: "Services under one roof" },
  { value: "24/7", label: "Async, worldwide delivery" },
  { value: "100%", label: "Custom-built, no templates" },
  { value: "2", label: "Founders who own your outcome" },
];

export const PROCESS = [
  {
    step: "01",
    title: "Discover",
    body: "We start with a free consult to understand your goals, constraints and budget — no jargon, no pressure.",
  },
  {
    step: "02",
    title: "Design",
    body: "We scope a fixed-price plan and design the solution — architecture, UX and success metrics agreed upfront.",
  },
  {
    step: "03",
    title: "Build",
    body: "We ship in fast, visible increments so you see progress every week, not just at the end.",
  },
  {
    step: "04",
    title: "Grow",
    body: "After launch we maintain, monitor and improve on a flexible monthly plan — so your product keeps getting better.",
  },
];

/* ---------------------------------------------------------------------------
   Placeholder projects for the "Our Work" VS Code section.
   Swap these out with real client work later — the shape is easy to edit.
--------------------------------------------------------------------------- */
export type ProjectFile = {
  name: string;
  lang: "typescript" | "python" | "yaml" | "markdown" | "tsx";
  content: string;
};

export type Project = {
  id: string;
  folder: string;
  label: string;
  client: string;
  category: string;
  year: string;
  tags: string[];
  summary: string;
  files: ProjectFile[];
};

export const PROJECTS: Project[] = [
  {
    id: "nova-support",
    folder: "nova-support-ai",
    label: "Nova Support AI",
    client: "D2C retail brand",
    category: "AI Solutions",
    year: "2025",
    tags: ["LLM", "RAG", "Next.js", "Support automation"],
    summary:
      "An AI support agent that resolves 68% of tickets automatically by answering from the brand's own docs, orders and policies — with clean human handoff.",
    files: [
      {
        name: "README.md",
        lang: "markdown",
        content: `# Nova Support AI

An always-on support agent built on a retrieval-augmented LLM.

## What we built
- Knowledge base ingestion from Zendesk, docs and order data
- Streaming chat widget embedded on the storefront
- Confidence-gated auto-replies with human handoff
- Analytics on deflection rate and CSAT

## Impact
- 68% of tickets resolved with zero human touch
- First-response time down from 4h to 6s
- Support headcount reallocated to retention`,
      },
      {
        name: "agent.ts",
        lang: "typescript",
        content: `import { retrieve } from "@/lib/vectorstore";
import { llm, type Message } from "@/lib/llm";

// Confidence gate — only auto-reply when we're sure.
const HANDOFF_THRESHOLD = 0.62;

export async function answer(question: string, history: Message[]) {
  const context = await retrieve(question, { topK: 6 });

  const { text, confidence } = await llm.complete({
    system: SUPPORT_PROMPT,
    context,
    history,
    question,
  });

  if (confidence < HANDOFF_THRESHOLD) {
    return { type: "handoff", reason: "low_confidence" } as const;
  }

  return { type: "answer", text, sources: context.sources } as const;
}`,
      },
    ],
  },
  {
    id: "atlas-commerce",
    folder: "atlas-commerce",
    label: "Atlas Commerce",
    client: "Furniture marketplace",
    category: "Product Engineering",
    year: "2025",
    tags: ["Next.js", "Headless", "Payments", "Edge"],
    summary:
      "A headless commerce platform rebuilt for speed — sub-second pages, edge-rendered catalog and a checkout that lifted conversion by 23%.",
    files: [
      {
        name: "README.md",
        lang: "markdown",
        content: `# Atlas Commerce

Headless storefront + custom checkout for a growing marketplace.

## What we built
- Edge-rendered catalog with 40k SKUs
- Real-time inventory + price sync
- One-page checkout with UPI, cards & EMI
- Admin dashboard for merchandising

## Impact
- Largest Contentful Paint: 3.9s -> 0.8s
- Checkout conversion +23%
- Infra cost down 41% on the same traffic`,
      },
      {
        name: "product.tsx",
        lang: "tsx",
        content: `import { getProduct } from "@/lib/catalog";
import { AddToCart } from "@/components/cart";

// Edge-rendered, cached per SKU — instant navigations.
export default async function ProductPage({ params }: Props) {
  const product = await getProduct(params.slug);

  return (
    <main className="grid gap-8 md:grid-cols-2">
      <Gallery images={product.images} />
      <section>
        <h1>{product.name}</h1>
        <Price value={product.price} emi={product.emi} />
        <AddToCart sku={product.sku} inStock={product.stock > 0} />
      </section>
    </main>
  );
}`,
      },
    ],
  },
  {
    id: "pulse-analytics",
    folder: "pulse-analytics",
    label: "Pulse Analytics",
    client: "B2B SaaS",
    category: "SEO & GEO",
    year: "2024",
    tags: ["SEO", "GEO", "Dashboards", "Automation"],
    summary:
      "A search-visibility platform that tracks rankings on Google and citations inside ChatGPT, Perplexity & AI Overviews — in one dashboard.",
    files: [
      {
        name: "README.md",
        lang: "markdown",
        content: `# Pulse Analytics

Track visibility across classic search AND AI answer engines.

## What we built
- Rank tracking for 2,000 keywords
- GEO monitor: is the brand cited in ChatGPT / Perplexity?
- Automated weekly reports to Slack
- Content gap + opportunity scoring

## Impact
- Organic traffic +140% in 6 months
- Cited in AI Overviews for 34 buyer queries
- Reporting time cut from a day to zero`,
      },
      {
        name: "geo_monitor.py",
        lang: "python",
        content: `from engines import chatgpt, perplexity, ai_overviews

# Ask each answer engine and check if the brand is cited.
async def check_citations(brand: str, queries: list[str]) -> dict:
    results = {}
    for query in queries:
        answers = await gather(
            chatgpt.ask(query),
            perplexity.ask(query),
            ai_overviews.ask(query),
        )
        results[query] = {
            engine: brand.lower() in ans.text.lower()
            for engine, ans in answers.items()
        }
    return results`,
      },
    ],
  },
  {
    id: "forge-devops",
    folder: "forge-devops",
    label: "Forge Pipeline",
    client: "Fintech scale-up",
    category: "Dev Ops",
    year: "2024",
    tags: ["CI/CD", "IaC", "Kubernetes", "Monitoring"],
    summary:
      "Zero-downtime delivery for a fintech team — from a scary manual deploy to 30+ safe releases a week with automated rollbacks.",
    files: [
      {
        name: "README.md",
        lang: "markdown",
        content: `# Forge Pipeline

CI/CD + infrastructure automation for a regulated fintech.

## What we built
- GitHub Actions -> canary -> production pipeline
- Terraform modules for repeatable infra
- Automated rollback on error-rate spikes
- Dashboards + on-call alerting

## Impact
- Deploys: 1/week (manual) -> 30+/week (automated)
- Mean time to recovery under 5 minutes
- Zero customer-facing downtime in 8 months`,
      },
      {
        name: "deploy.yml",
        lang: "yaml",
        content: `name: deploy
on:
  push:
    branches: [main]

jobs:
  ship:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Build & test
        run: make ci
      - name: Canary rollout
        run: kubectl apply -f k8s/canary.yml
      - name: Guard error rate
        run: ./scripts/guard.sh --threshold 0.5 --rollback
      - name: Promote to production
        run: kubectl apply -f k8s/prod.yml`,
      },
    ],
  },
];

export function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
