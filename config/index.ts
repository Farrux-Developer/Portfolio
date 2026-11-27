export type ProjectCategory = 'Full-stack' | 'Frontend' | 'Tools';

export interface BuildDetail {
  title: string;
  description: string;
  code?: {
    filename: string;
    language: string;
    snippet: string;
  };
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  year: string;
  role: string;
  featured: boolean;
  summary: string;
  problemSummary: string;
  resultSummary: string;
  metrics: { label: string; value: string }[];
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
  imageAlt: string;
  previewVariant: 'telemetry' | 'workflow' | 'cli' | 'commerce' | 'design-system';
  caseStudy: {
    problem: string;
    approach: string;
    tradeoffs: string[];
    buildDetails: BuildDetail[];
    result: string;
    learnings: string;
  };
}

export interface SkillGroup {
  id: string;
  title: string;
  context: string;
  items: {
    name: string;
    icon: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  achievements: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
}

export const siteConfig = {
  // [EDIT ME] Replace with your exact full name if desired
  name: 'Farrux',
  fullName: 'Farrux [EDIT ME: Surname]',
  brandMark: 'Farrux',
  githubUsername: 'Farrux-Developer',
  // [EDIT ME] Update domain when deployed to Vercel
  siteUrl: process.env.APP_URL || 'https://farrux.dev',
  title: 'Farrux — Full-Stack Developer & Next.js Architect',
  description:
    'Portfolio of Farrux, a full-stack developer building fast, accessible web products with React 19, Next.js, TypeScript, and PostgreSQL.',
  location: 'Tashkent / Remote [EDIT ME]',
  availability: 'Open to Senior Full-Stack & Frontend roles',
  // [EDIT ME] Replace with your real email address
  email: 'hello@farrux.dev',
  resumeUrl: '/Farrux-CV.pdf',
  hero: {
    eyebrow: "Hi, I'm Farrux",
    roles: [
      'Full-Stack Developer',
      'React & Next.js Specialist',
      'Open-Source Contributor',
    ],
    // [EDIT ME] Tailor this one-line value proposition to your primary target roles
    valueProposition:
      'I ship resilient web applications and developer tools that turn slow, fragmented workflows into sub-second interfaces—from schema design to production deployment.',
    primaryCta: 'View My Work',
    secondaryCta: 'Download CV',
  },
  socials: {
    github: 'https://github.com/Farrux-Developer',
    // [EDIT ME] Replace with your real LinkedIn profile URL
    linkedin: 'https://linkedin.com/in/farrux-developer',
    // [EDIT ME] Replace with your real email
    email: 'mailto:hello@farrux.dev',
    // [EDIT ME] Replace with your real Telegram handle
    telegram: 'https://t.me/Farrux_Developer',
  },
  navLinks: [
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
  heroCodeTabs: [
    {
      filename: 'lib/cache-engine.ts',
      language: 'typescript',
      code: `import { unstable_cache } from 'next/cache';
import { db } from '@/lib/db';

export const getMetrics = unstable_cache(
  async (orgId: string) => {
    const rows = await db.query.deploys.findMany({
      where: (d, { eq }) => eq(d.orgId, orgId),
      orderBy: (d, { desc }) => [desc(d.createdAt)],
      limit: 50,
    });

    const okCount = rows.filter((r) => r.ok).length;
    return {
      p95Ms: computePercentile(rows, 0.95),
      successRate: rows.length ? okCount / rows.length : 1,
    };
  },
  ['workspace-metrics'],
  { revalidate: 60, tags: ['deployments'] }
);`,
    },
    {
      filename: 'app/api/contact/route.ts',
      language: 'typescript',
      code: `import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/portfolio';

export async function POST(req: Request) {
  const payload = await req.json();
  const parsed = contactSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: parsed.error.flatten() },
      { status: 400 }
    );
  }

  return NextResponse.json({
    ok: true,
    receivedAt: new Date().toISOString(),
  });
}`,
    },
  ],
  // [EDIT ME] Replace with your actual top projects from github.com/Farrux-Developer
  projects: [
    {
      slug: 'pulseboard-observability',
      title: 'PulseBoard — Edge Deployment & Latency Console',
      category: 'Full-stack',
      year: '2025',
      role: 'Lead Full-Stack Engineer',
      featured: true,
      summary:
        'Real-time release health dashboard replacing manual log tailing across distributed API workers.',
      problemSummary:
        'Engineering teams wasted 20+ minutes after every release cross-referencing three separate log aggregators to spot p95 regressions.',
      resultSummary:
        'Built an edge-ingested telemetry console with instant diffing and WebSocket streaming, cutting incident triage time by 64% across 14 production services.',
      metrics: [
        { label: 'Triage Time', value: '-64%' },
        { label: 'Query Latency', value: '38ms p95' },
        { label: 'Daily Events', value: '2.4M+' },
      ],
      techStack: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Redis', 'Tailwind CSS'],
      liveUrl: 'https://github.com/Farrux-Developer',
      githubUrl: 'https://github.com/Farrux-Developer',
      image: '/images/projects/pulseboard.svg',
      imageAlt: 'PulseBoard edge deployment latency and release diffing interface',
      previewVariant: 'telemetry',
      caseStudy: {
        problem:
          'When a deploy degraded checkout latency, engineers had to open CloudWatch logs, check CI build hashes, and manually correlate timestamps in Slack. By the time the offending commit was isolated, thousands of requests had already timed out. Existing APM suites were too slow for rapid deploy-by-deploy comparisons.',
        approach:
          'I designed a write-light ingestion pipeline backed by partitioned time-series tables in PostgreSQL and a short-lived Redis ring buffer for live tailing. On the client, React Server Components render the baseline release snapshot while a thin streaming island subscribes only to active anomaly deltas.',
        tradeoffs: [
          'Chose partitioned PostgreSQL over a dedicated ClickHouse cluster to keep infrastructure single-region and maintainable by a 4-person team.',
          'Aggregated 10-second rollups at write time instead of running full-table scans on read, trading 4% storage overhead for sub-40ms dashboard loads.',
          'Used server-sent events instead of bidirectional WebSockets to eliminate sticky-session routing on serverless edge nodes.',
        ],
        buildDetails: [
          {
            title: 'Zero-Allocation Percentile Ring Buffer',
            description:
              'Computed rolling p50/p95/p99 latency buckets inside a fixed-size typed array per worker, keeping memory flat during traffic spikes.',
            code: {
              filename: 'lib/percentile-ring.ts',
              language: 'typescript',
              snippet: `export function computeP95(samples: Float64Array): number {
  if (samples.length === 0) return 0;
  const sorted = Float64Array.from(samples).sort();
  const idx = Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95));
  return Math.round(sorted[idx] * 10) / 10;
}`,
            },
          },
          {
            title: 'Release Diff Timeline with Keyboard Navigation',
            description:
              'Added Vim-style j/k release hopping and instant before/after percentile deltas so on-call engineers never reach for a mouse during an incident.',
          },
          {
            title: 'Static Shell + Streaming Telemetry Islands',
            description:
              'Kept the navigation chrome, filters, and schema headers statically cached while streaming live metric frames directly into SVG sparklines.',
          },
        ],
        result:
          'Adopted across 14 microservices within three weeks of launch. Mean time to identify a bad deploy dropped from 22 minutes to under 8 minutes, and the dashboard maintained a 99 Lighthouse Performance score.',
        learnings:
          'Shipping fast observability tools is 30% query optimization and 70% eliminating visual noise—highlighting only changed percentiles beat showing 40 charts on one screen.',
      },
    },
    {
      slug: 'flowcraft-form-engine',
      title: 'FlowCraft — Schema-Driven Workflow & Form Builder',
      category: 'Frontend',
      year: '2025',
      role: 'Frontend Architect',
      featured: true,
      summary:
        'Visual conditional-logic editor that compiles user flows directly into type-safe Zod schemas and accessible React forms.',
      problemSummary:
        'Product managers waited two weeks per onboarding funnel tweak because conditional steps were hardcoded across 18 React components.',
      resultSummary:
        'Engineered a drag-and-drop DAG editor that exports strict TypeScript/Zod definitions, reducing onboarding iteration cycles from 14 days to 45 minutes.',
      metrics: [
        { label: 'Release Cycle', value: '14d -> 45m' },
        { label: 'Bundle Size', value: '18.4 kB' },
        { label: 'A11y Score', value: '100/100' },
      ],
      techStack: ['React 19', 'TypeScript', 'Zod', 'Motion', 'Tailwind CSS'],
      liveUrl: 'https://github.com/Farrux-Developer',
      githubUrl: 'https://github.com/Farrux-Developer',
      image: '/images/projects/flowcraft.svg',
      imageAlt: 'FlowCraft conditional workflow and schema form compiler interface',
      previewVariant: 'workflow',
      caseStudy: {
        problem:
          'Every time compliance rules changed for merchant onboarding, frontend engineers had to rewrite nested if/else validation branches, update API payloads, and manually verify keyboard focus order across multi-step screens.',
        approach:
          'Instead of storing opaque JSON blobs that break at runtime, I modeled the entire flow as a validated Directed Acyclic Graph (DAG) with a pure TypeScript compiler that emits deterministic step trees and Zod validation schemas.',
        tradeoffs: [
          'Built a custom lightweight adjacency-list DAG engine (2.1 kB) instead of pulling in heavy canvas libraries, cutting initial JS payload by 68%.',
          'Enforced cycle detection at edit time so invalid branching states can never be saved or published to production.',
        ],
        buildDetails: [
          {
            title: 'Cycle-Safe Graph Validation',
            description:
              'Runs depth-first cycle detection on every edge mutation in under 0.2ms, preventing infinite redirect loops before preview.',
            code: {
              filename: 'lib/dag-validator.ts',
              language: 'typescript',
              snippet: `export function hasCycle(edges: Map<string, string[]>, start: string): boolean {
  const visited = new Set<string>();
  const stack = new Set<string>();

  const dfs = (node: string): boolean => {
    if (stack.has(node)) return true;
    if (visited.has(node)) return false;
    visited.add(node);
    stack.add(node);
    for (const next of edges.get(node) ?? []) {
      if (dfs(next)) return true;
    }
    stack.delete(node);
    return false;
  };

  return dfs(start);
}`,
            },
          },
          {
            title: 'Accessible Focus Management Across Steps',
            description:
              'Automatically moves focus to the newly mounted step heading with polite ARIA live announcements for screen readers.',
          },
        ],
        result:
          'Non-engineers shipped 11 onboarding experiments in the first quarter without a single frontend regression or broken API contract.',
        learnings:
          'Treating UI builders as compilers—with strict intermediate representations and unit-tested transitions—prevents almost every runtime edge case.',
      },
    },
    {
      slug: 'envguard-cli',
      title: 'EnvGuard — Zero-Dep Environment Contract Linter',
      category: 'Tools',
      year: '2024',
      role: 'Creator & Maintainer',
      featured: true,
      summary:
        'Open-source CLI and GitHub Action that validates runtime environment variables against typed contracts in CI.',
      problemSummary:
        'Silent missing environment variables caused 30% of staging deployment crashes because `.env.example` drifted out of sync with application code.',
      resultSummary:
        'Published a zero-dependency AST scanner and Zod contract runner used in 40+ repositories, catching config drift in 120ms during pull requests.',
      metrics: [
        { label: 'CI Check Time', value: '120ms' },
        { label: 'Runtime Deps', value: '0' },
        { label: 'Config Crashes', value: '0 since launch' },
      ],
      techStack: ['Node.js', 'TypeScript', 'AST Parsing', 'GitHub Actions'],
      liveUrl: 'https://github.com/Farrux-Developer',
      githubUrl: 'https://github.com/Farrux-Developer',
      image: '/images/projects/envguard.svg',
      imageAlt: 'EnvGuard CLI terminal output checking environment contracts',
      previewVariant: 'cli',
      caseStudy: {
        problem:
          'Developers regularly added a new `process.env.STRIPE_WEBHOOK_SECRET` in a feature branch without documenting it in `.env.example` or deployment manifests. Builds passed, and the app only crashed hours later when the webhook route was first hit.',
        approach:
          'I created a fast static analyzer using Node built-ins that scans `process.env` references across TypeScript files, diffs them against `.env.example` and schema definitions, and fails CI with exact file and line numbers.',
        tradeoffs: [
          'Avoided heavy Babel/TypeScript compiler API startup (~1.8s) by writing a targeted lexer for static `process.env.*` and `import.meta.env.*` member expressions (~120ms).',
          'Shipped as a single ESM bundle with zero runtime dependencies to keep CI install times instant.',
        ],
        buildDetails: [
          {
            title: 'Deterministic Diff Output for CI Annotations',
            description:
              'Formats missing keys directly into GitHub Actions `::error file=...,line=...::` annotations so reviewers see the exact missing secret inline on the PR diff.',
          },
          {
            title: 'Secret Leak Guardrails',
            description:
              'Warns immediately if any variable prefixed with `NEXT_PUBLIC_` matches high-entropy secret patterns or private key headers.',
          },
        ],
        result:
          'Eliminated staging config-drift outages entirely across adopting teams and achieved 100% test coverage using Node’s native `node:test` runner.',
        learnings:
          'Developer tools succeed when they run faster than a developer’s patience—keeping execution under 150ms turned an optional check into a default pre-commit hook.',
      },
    },
    {
      slug: 'cartpulse-storefront',
      title: 'CartPulse — Edge-Cached Headless Storefront',
      category: 'Full-stack',
      year: '2024',
      role: 'Full-Stack Developer',
      featured: false,
      summary:
        'High-conversion headless storefront with optimistic cart mutations and sub-200ms regional catalog caching.',
      problemSummary:
        'A legacy SPA storefront suffered from 3.4s LCP and 22% mobile cart abandonment due to client-side waterfall fetches.',
      resultSummary:
        'Rebuilt on Next.js App Router with stale-while-revalidate catalog pages and optimistic cart updates, lifting mobile checkout conversion by 19%.',
      metrics: [
        { label: 'LCP Time', value: '0.9s' },
        { label: 'Conversion Lift', value: '+19%' },
        { label: 'Lighthouse', value: '99/100' },
      ],
      techStack: ['Next.js', 'React', 'TypeScript', 'Stripe', 'Prisma'],
      liveUrl: 'https://github.com/Farrux-Developer',
      githubUrl: 'https://github.com/Farrux-Developer',
      image: '/images/projects/cartpulse.svg',
      imageAlt: 'CartPulse headless commerce catalog and instant cart drawer',
      previewVariant: 'commerce',
      caseStudy: {
        problem:
          'Customers on 3G/4G mobile connections waited over three seconds for product grids to hydrate, and every "Add to Cart" tap blocked the button for 600ms waiting on an API roundtrip.',
        approach:
          'Moved catalog queries into statically generated Next.js Server Components with on-demand tag revalidation when inventory changed, paired with `useOptimistic` for instant cart feedback.',
        tradeoffs: [
          'Stored anonymous cart IDs in HTTP-only cookies rather than `localStorage` so Server Components can render accurate cart counts on first byte with zero layout shift.',
        ],
        buildDetails: [
          {
            title: 'Zero-CLS Server-Hydrated Cart Count',
            description:
              'Read the signed cart cookie at request edge so header badges never flicker from 0 to N after hydration.',
          },
          {
            title: 'Webhook Idempotency Lock',
            description:
              'Used database unique constraints on Stripe event IDs to guarantee duplicate webhook deliveries never double-decrement inventory.',
          },
        ],
        result:
          'Cut Largest Contentful Paint from 3.4s to 0.9s and raised mobile checkout completion by 19% over a 60-day A/B window.',
        learnings:
          'Perceived performance is mostly architecture: rendering real HTML at the edge removes entire classes of loading spinners.',
      },
    },
    {
      slug: 'tokenforge-ui',
      title: 'TokenForge — Accessible Design System & Token Sync',
      category: 'Frontend',
      year: '2024',
      role: 'UI Systems Engineer',
      featured: false,
      summary:
        'WCAG AA-enforced component library and Tailwind v4 CSS token pipeline shared across four web products.',
      problemSummary:
        'Four internal apps drifted into inconsistent button styles, broken dark-mode contrast, and duplicate modal implementations.',
      resultSummary:
        'Consolidated 34 primitives into a single versioned package with automated contrast checks, halving UI bug reports.',
      metrics: [
        { label: 'Components', value: '34 primitives' },
        { label: 'UI Bug Rate', value: '-52%' },
        { label: 'WCAG Contrast', value: 'AA verified' },
      ],
      techStack: ['TypeScript', 'Tailwind CSS v4', 'Radix Primitives', 'Vitest'],
      liveUrl: 'https://github.com/Farrux-Developer',
      githubUrl: 'https://github.com/Farrux-Developer',
      image: '/images/projects/tokenforge.svg',
      imageAlt: 'TokenForge accessible component and color contrast inspector',
      previewVariant: 'design-system',
      caseStudy: {
        problem:
          'Designers updated semantic surface tokens in Figma, but engineers manually copied hex values into four repositories—frequently introducing low-contrast text in dark mode.',
        approach:
          'Built a token compiler that outputs Tailwind v4 `@theme` CSS variables alongside a relative-luminance contrast assertion script that fails builds if any foreground/background pair drops below 4.5:1.',
        tradeoffs: [
          'Wrapped unstyled Radix primitives instead of writing custom focus-trap and ARIA combobox logic from scratch, guaranteeing screen-reader compliance.',
        ],
        buildDetails: [
          {
            title: 'Automated WCAG 2.1 Contrast Gate',
            description:
              'Parses semantic token pairs in CI and computes exact luminance ratios before publishing a new package version.',
          },
          {
            title: 'Single-File Theme Parity',
            description:
              'Structured light and dark tokens with CSS custom properties so components require zero runtime theme context overhead.',
          },
        ],
        result:
          'Adopted across all four product teams in one sprint, eliminating dark-mode contrast regressions and cutting new feature UI assembly time by ~35%.',
        learnings:
          'Accessibility scales best when it is enforced automatically in the token layer rather than reviewed manually in PRs.',
      },
    },
  ] satisfies Project[],

  skills: [
    {
      id: 'core',
      title: 'Core Stack',
      context: 'React 19, Next.js 15/16, TypeScript & PostgreSQL — my daily production stack.',
      items: [
        { name: 'TypeScript (Strict)', icon: 'code' },
        { name: 'React 19', icon: 'layers' },
        { name: 'Next.js App Router', icon: 'globe' },
        { name: 'Node.js', icon: 'server' },
        { name: 'PostgreSQL', icon: 'database' },
        { name: 'Tailwind CSS v4', icon: 'palette' },
        { name: 'Prisma / Drizzle', icon: 'workflow' },
        { name: 'Zod & Validation', icon: 'shield' },
      ],
    },
    {
      id: 'comfortable',
      title: 'Also Comfortable With',
      context: 'Tools I reach for when solving caching, infrastructure, testing, and motion problems.',
      items: [
        { name: 'Redis & Queues', icon: 'zap' },
        { name: 'Docker & CI/CD', icon: 'box' },
        { name: 'GraphQL / tRPC', icon: 'network' },
        { name: 'Playwright & Node Test', icon: 'check' },
        { name: 'Framer Motion', icon: 'sparkles' },
        { name: 'Vercel & Edge', icon: 'cloud' },
        { name: 'Python / FastAPI', icon: 'terminal' },
        { name: 'Figma Systems', icon: 'layout' },
      ],
    },
  ] satisfies SkillGroup[],

  // [EDIT ME] Replace with your actual work history and quantified outcomes
  experience: [
    {
      id: 'exp-1',
      role: 'Senior Full-Stack Developer [EDIT ME]',
      company: 'FinStack Labs [EDIT ME]',
      location: 'Remote',
      period: '2024 — Present',
      achievements: [
        'Architected a Next.js App Router customer portal serving 45,000+ monthly active users with a 98 Lighthouse Performance score.',
        'Reduced PostgreSQL reporting query p95 latency from 920ms to 64ms by introducing covering indexes and incremental materialized views.',
        'Established automated Playwright + node:test CI gates that cut production UI regressions by 58% over two quarters.',
      ],
    },
    {
      id: 'exp-2',
      role: 'Full-Stack Engineer [EDIT ME]',
      company: 'CloudPulse Studio [EDIT ME]',
      location: 'Tashkent / Hybrid',
      period: '2022 — 2024',
      achievements: [
        'Led frontend migration from legacy SPA to TypeScript + React Server Components, shrinking client bundle size by 47%.',
        'Built an idempotent Stripe + webhook billing microservice handling $1.2M+ in annual recurring transactions with zero double-charges.',
        'Mentored 3 junior engineers through weekly architecture reviews and strict schema-first API design.',
      ],
    },
    {
      id: 'exp-3',
      role: 'Frontend Developer [EDIT ME]',
      company: 'Digital Craft Agency [EDIT ME]',
      location: 'Tashkent',
      period: '2021 — 2022',
      achievements: [
        'Delivered 12+ responsive marketing sites and SaaS dashboards with WCAG 2.1 AA accessibility compliance.',
        'Created a shared Tailwind component starter kit that cut new client project bootstrap time from 4 days to 6 hours.',
      ],
    },
  ] satisfies ExperienceItem[],

  // [EDIT ME] Replace with real endorsements from managers or teammates
  testimonials: [
    {
      id: 'test-1',
      quote:
        'Before Farrux stepped in, our onboarding funnel broke whenever product changed a single field rule. He built a schema-driven flow engine in three weeks and dropped our release cycle from two weeks to under an hour.',
      author: 'Alexey Morozov [EDIT ME]',
      role: 'VP of Engineering',
      organization: 'FinStack Labs',
    },
    {
      id: 'test-2',
      quote:
        'Farrux is one of the rare engineers who cares equally about PostgreSQL query plans and 16px typographic alignment. Every PR he ships is clean, tested, and ready for production.',
      author: 'Sarah Jenkins [EDIT ME]',
      role: 'Staff Product Designer',
      organization: 'CloudPulse Studio',
    },
  ] satisfies TestimonialItem[],

  about: {
    headline: 'Building software that respects the user’s time and the team’s codebase.',
    photoUrl: '/images/farrux-portrait.svg',
    photoCaption: '[EDIT ME] Replace public/images/farrux-portrait.svg with your real portrait photo',
    // [EDIT ME] Customize this story-driven bio with your personal journey
    bio: [
      "I started writing code by automating repetitive data-entry spreadsheets in high school, which taught me a lesson I still build by today: software is only valuable when it removes real friction for the person using it.",
      "Over the past four years, I've worked across early-stage startups and product teams—owning everything from PostgreSQL data modeling and API contracts to accessible, keyboard-first React interfaces. I treat performance and accessibility as architectural defaults, not late-stage polish.",
      "When I'm shipping a feature, I look for the simplest mental model that scales: Server Components for fast initial reads, strict TypeScript + Zod boundaries between client and server, and small, purposeful animations that clarify state changes instead of slowing people down.",
    ],
    values: [
      {
        title: 'Clarity Over Cleverness',
        description:
          'Code is read ten times more often than it is written. I optimize for explicit types, shallow abstractions, and clear naming.',
      },
      {
        title: 'Measured Performance',
        description:
          'Every kilobyte of client JavaScript has a battery and latency cost. Keep logic on the server unless interactivity demands otherwise.',
      },
      {
        title: 'Accessibility by Default',
        description:
          'Semantic HTML, predictable keyboard focus, and WCAG AA contrast ratios are table stakes—not optional enhancements.',
      },
    ],
    techPhilosophy:
      'Pick boring, well-understood databases (PostgreSQL), pair them with end-to-end TypeScript contracts, push rendering to the server by default, and keep interactive islands tiny and well-tested.',
    // [EDIT ME] Update with what you're actively exploring right now
    currentlyLearning:
      'Distributed SQLite replication patterns, WebGPU shader fundamentals, and zero-downtime Postgres schema migrations.',
    // [EDIT ME] Add a genuine human detail outside coding
    funDetail:
      'I roast single-origin pour-over coffee on weekends, keep a strict Inbox Zero streak, and still prefer debugging with a mechanical split keyboard.',
  },

  contact: {
    heading: "Let's build something fast and reliable.",
    subheading:
      'Looking for a senior full-stack engineer who owns outcomes from database schema to pixel-level UI? Send a note below.',
    responsePromise: 'I usually reply within 24 hours.',
  },
};
