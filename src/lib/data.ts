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
   Real client work.
   `shot` is a file in /public/work. Web projects use a screenshot of the live
   site; non-web projects use a supplied image.
--------------------------------------------------------------------------- */
export type Project = {
  id: string;
  label: string;
  client: string;
  /** Client engagement vs. our own product work. */
  kind: "client" | "internal";
  category: string;
  year: string;
  /** Omitted when there's no public URL to link to. */
  url?: string;
  /**
   * Path under /public/work. Omit until the image actually exists — the card
   * renders a labelled placeholder instead of a broken image.
   */
  shot?: string;
  tags: string[];
  summary: string;
};

export const PROJECTS: Project[] = [
  {
    id: "abc-guitar-lessons",
    label: "ABC Guitar Lessons",
    client: "ABC Guitar Lessons",
    kind: "client",
    category: "Website Building",
    year: "2026",
    url: "https://abcguitars.netlify.app/",
    shot: "/work/abc-guitar-lessons.webp",
    tags: ["Website", "Responsive", "Music tuition"],
    summary:
      "A complete website for an independent guitar educator — course listings, instructor story and a booking flow, built fast and mobile-first.",
  },
  {
    id: "sna-bespoke",
    label: "S&A Bespoke",
    client: "S&A Bespoke",
    kind: "client",
    category: "UI/UX Design",
    year: "2026",
    url: "https://www.snabespoke.com/",
    shot: "/work/sna-bespoke.webp",
    tags: ["UI/UX", "E-learning", "Content"],
    summary:
      "Interface and experience design for a content and e-learning studio — structuring GEO-optimised content services and online course offerings into a clear, navigable site.",
  },
  {
    id: "stratagem-scholars",
    label: "Stratagem Scholars",
    client: "Stratagem Scholars",
    kind: "client",
    category: "UI/UX Design",
    year: "2025",
    url: "https://stratagemscholars.com",
    tags: ["UI/UX", "Web design", "Education"],
    summary:
      "End-to-end interface design for an education platform — a clear visual system and page structure built to make programmes easy to browse and enquiries easy to start.",
  },
  {
    id: "club-count",
    label: "Club Count",
    client: "In-house project",
    kind: "internal",
    category: "Product Engineering",
    year: "2026",
    url: "https://club-count-app.netlify.app/",
    shot: "/work/club-count.webp",
    tags: ["React", "FastAPI", "Postgres", "Sports data"],
    summary:
      "Cross-sport metrics for players, teams, clubs and tournaments — one scoreboard spanning every league, built on a React front end with a serverless FastAPI and Postgres back end.",
  },
  {
    id: "bestiary",
    label: "Bestiary",
    client: "In-house project",
    kind: "internal",
    category: "AI Solutions",
    year: "2026",
    shot: "/work/bestiary.webp",
    tags: ["LLM", "Desktop app", "RAG", "Python"],
    summary:
      "A local-first desktop assistant that answers from your own documents — drop files into a project, ask in plain language, and get grounded answers without shipping anything to a third-party service.",
  },
  {
    id: "painhub",
    label: "PainHub",
    client: "In-house project",
    kind: "internal",
    category: "Product Engineering",
    year: "2026",
    shot: "/work/painhub.webp",
    tags: ["Next.js", "Postgres", "Civic tech", "Community"],
    summary:
      "A civic platform where people report the problems around them — potholes, power cuts, fuel quality — and back each other's reports, with state-level heat maps, debates and trending issues across India.",
  },
];

export function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
