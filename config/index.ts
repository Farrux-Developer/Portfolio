import type { ProjectTypeId } from './pricing.config';

export type LocaleCode = 'en' | 'ru' | 'uz';

export type Localized = Record<LocaleCode, string>;

export interface WorkCaseStudy {
  slug: 'kinora' | 'repoaudit' | 'umomax' | 'core-code';
  title: string;
  featured: boolean;
  year: string;
  category: 'Full-Stack' | 'AI & DevTools' | 'Commercial Web' | 'Design System';
  serviceMatch: ProjectTypeId;
  techStack: string[];
  repoName: string;
  githubUrl: string;
  liveUrl: string;
  desktopImage: string;
  desktopWebp: string;
  mobileImage: string;
  mobileWebp: string;
  codeFile: string;
  codeLanguage: string;
  codeSnippet: string;
}

export interface LabRepo {
  slug: 'core-code' | 'admin-panel' | 'vue-app';
  title: string;
  stack: string[];
  githubUrl: string;
  liveUrl: string;
}

export interface ServiceItemConfig {
  slug: ProjectTypeId;
  caseStudySlug: WorkCaseStudy['slug'];
  iconName: 'layout' | 'building' | 'cpu' | 'creditCard' | 'database';
  stack: string[];
}

export interface ContactConfig {
  email: string;
  telegramDm: string;
  phoneHref: string;
  whatsappHref: string;
  responsePromise: string;
}

export const siteConfig = {
  owner: {
    name: {
      en: 'Farrux Igamberdiev',
      // TODO(owner): Confirm the Russian spelling "Фаррух Игамбердиев"
      ru: 'Фаррух Игамбердиев',
      uz: 'Farrux Igamberdiyev',
    } satisfies Localized,
    location: {
      en: 'Tashkent, Uzbekistan',
      ru: 'Ташкент, Узбекистан',
      uz: 'Toshkent, O‘zbekiston',
    } satisfies Localized,
    shortBrand: 'FARRUX',
    githubUsername: 'Farrux-Developer',
    telegramUsername: '@farrux_igamberdiev',
    linkedinUsername: 'farrux-igamberdiev',
    email: 'farruxwebsitedeveloper@gmail.com',
    // Keep phone ONLY behind interactive tel: or WhatsApp links, never raw HTML text.
    phoneHref: 'tel:+998333030340',
    whatsappHref: 'https://wa.me/998333030340',
    resumeUrl: '/Farrux-CV.pdf', // TODO(owner): Replace public/Farrux-CV.pdf with exported PDF CV
  },
  socials: {
    github: 'https://github.com/Farrux-Developer',
    linkedin: 'https://www.linkedin.com/in/farrux-igamberdiev-64186a430',
    telegramDm: 'https://t.me/farrux_igamberdiev',
    telegramChannel: 'https://t.me/FrontEndandBackEndDevelopement',
    youtube: 'https://www.youtube.com/channel/UC96bbw9mTZi9bT_QZcKBnSA',
    email: 'mailto:farruxwebsitedeveloper@gmail.com',
  },
  contact: {
    email: 'farruxwebsitedeveloper@gmail.com',
    telegramDm: 'https://t.me/farrux_igamberdiev',
    phoneHref: 'tel:+998333030340',
    whatsappHref: 'https://wa.me/998333030340',
    responsePromise: 'I usually reply within 24 hours.',
  } satisfies ContactConfig,
  stack: [
    'TypeScript',
    'Next.js',
    'React 19',
    'Vue 3',
    'Tailwind CSS',
    'Node.js',
    'PostgreSQL',
    'SQLite',
    'Prisma',
    'Payme & Click',
    'Three.js',
    'GSAP + Lenis',
    'Git & Linux',
  ],
  services: [
    {
      slug: 'landing-page',
      caseStudySlug: 'umomax',
      iconName: 'layout',
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Motion', 'Technical SEO'],
    },
    {
      slug: 'business-website',
      caseStudySlug: 'core-code',
      iconName: 'building',
      stack: ['Next.js', 'next-intl', 'PostgreSQL', 'GSAP / Motion', 'Analytics'],
    },
    {
      slug: 'web-app-dashboard',
      caseStudySlug: 'kinora',
      iconName: 'cpu',
      stack: ['Next.js', 'React 19', 'Prisma', 'PostgreSQL', 'NextAuth', 'Zod'],
    },
    {
      slug: 'payments-integration',
      caseStudySlug: 'kinora',
      iconName: 'creditCard',
      stack: ['Payme', 'Click', 'Insurance Logic', 'Server Validation', 'Webhooks'],
    },
    {
      slug: 'data-automation',
      caseStudySlug: 'repoaudit',
      iconName: 'database',
      stack: ['Node.js', 'Excel Parsing', 'SQLite / PostgreSQL', 'Prisma', 'REST APIs'],
    },
  ] satisfies ServiceItemConfig[],
  work: [
    {
      slug: 'kinora',
      title: 'Kinora',
      featured: true,
      year: '2026',
      category: 'Full-Stack',
      serviceMatch: 'web-app-dashboard',
      techStack: [
        'Next.js',
        'React 19',
        'TypeScript',
        'PostgreSQL',
        'Prisma',
        'NextAuth',
        'Three.js',
        'Lenis',
        'Zod',
      ],
      repoName: 'Kinora',
      githubUrl: 'https://github.com/Farrux-Developer/Kinora',
      liveUrl: 'https://kinora-gilt.vercel.app/',
      desktopImage: '/images/work/kinora-desktop.avif',
      desktopWebp: '/images/work/kinora-desktop.webp',
      mobileImage: '/images/work/kinora-mobile.avif',
      mobileWebp: '/images/work/kinora-mobile.webp',
      codeFile: 'prisma/schema.prisma',
      codeLanguage: 'prisma',
      codeSnippet: `model ListItem {
  id          String    @id @default(cuid())
  userId      String
  listType    ListType
  mediaType   MediaType
  tmdbId      Int
  title       String
  voteAverage Float     @default(0)
  @@unique([userId, listType, mediaType, tmdbId])
}`,
    },
    {
      slug: 'repoaudit',
      title: 'RepoAudit',
      featured: true,
      year: '2026',
      category: 'AI & DevTools',
      serviceMatch: 'data-automation',
      techStack: [
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'Gemini API',
        'Zod',
        'React Markdown',
        'Node Test Runner',
      ],
      repoName: 'RepoAudit',
      githubUrl: 'https://github.com/Farrux-Developer/RepoAudit',
      liveUrl: 'https://repo-audit-psi.vercel.app',
      desktopImage: '/images/work/repoaudit-desktop.avif',
      desktopWebp: '/images/work/repoaudit-desktop.webp',
      mobileImage: '/images/work/repoaudit-mobile.avif',
      mobileWebp: '/images/work/repoaudit-mobile.webp',
      codeFile: 'app/api/audit/route.ts',
      codeLanguage: 'typescript',
      codeSnippet: `// Structured intake -> findings -> refactor cards -> interview prep
const AuditInputSchema = z.object({
  repository: z.string().min(1),
  language: z.enum(['en', 'ru']),
  maxFindings: z.number().int().min(1).max(30),
  nowBudgetMinutes: z.number().int().positive(),
});`,
    },
    {
      slug: 'umomax',
      title: 'UMOMAX',
      featured: true,
      year: '2026',
      category: 'Commercial Web',
      serviceMatch: 'landing-page',
      techStack: [
        'React 19',
        'TypeScript',
        'Vite',
        'GSAP',
        'Lenis',
        'Framer Motion',
        'i18next',
        'MUI',
      ],
      repoName: 'UMOMAX',
      githubUrl: 'https://github.com/Farrux-Developer/UMOMAX',
      liveUrl: 'https://umomax-premium-real-m3mk.bolt.host',
      desktopImage: '/images/work/umomax-desktop.avif',
      desktopWebp: '/images/work/umomax-desktop.webp',
      mobileImage: '/images/work/umomax-mobile.avif',
      mobileWebp: '/images/work/umomax-mobile.webp',
      codeFile: 'src/components/Hero.tsx',
      codeLanguage: 'typescript',
      codeSnippet: `gsap.to(imgRef.current, {
  scale: 1.12,
  ease: 'none',
  scrollTrigger: {
    trigger: imgRef.current,
    start: 'top top',
    end: 'bottom top',
    scrub: 1.5,
  },
});`,
    },
    {
      slug: 'core-code',
      title: 'CORE-CODE',
      featured: false,
      year: '2026',
      category: 'Design System',
      serviceMatch: 'business-website',
      techStack: [
        'React 19',
        'TypeScript',
        'Tailwind CSS v4',
        'Motion',
        'Swiss Grid',
      ],
      repoName: 'CORE-CODE',
      githubUrl: 'https://github.com/Farrux-Developer/CORE-CODE',
      liveUrl: 'https://core-code-rho.vercel.app',
      desktopImage: '/images/work/core-code-desktop.avif',
      desktopWebp: '/images/work/core-code-desktop.webp',
      mobileImage: '/images/work/core-code-mobile.avif',
      mobileWebp: '/images/work/core-code-mobile.webp',
      codeFile: 'src/index.css',
      codeLanguage: 'css',
      codeSnippet: `@theme {
  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui;
  --font-serif: "Playfair Display", Georgia, serif;
}`,
    },
  ] satisfies WorkCaseStudy[],
  labRepos: [
    {
      slug: 'core-code',
      title: 'CORE-CODE',
      stack: ['React 19', 'TypeScript', 'Tailwind v4', 'Motion'],
      githubUrl: 'https://github.com/Farrux-Developer/CORE-CODE',
      liveUrl: 'https://core-code-rho.vercel.app',
    },
    {
      slug: 'admin-panel',
      title: 'Admin-panel',
      stack: ['Next.js', 'Three.js', 'Recharts', 'Zustand', 'JOSE JWT'],
      githubUrl: 'https://github.com/Farrux-Developer/Admin-panel',
      liveUrl: 'https://admin-panel-farrux2.vercel.app',
    },
    {
      slug: 'vue-app',
      title: 'Vue-app',
      stack: ['Vue 3', 'Vite', 'Composition API'],
      githubUrl: 'https://github.com/Farrux-Developer/Vue-app',
      liveUrl: 'https://vue-app-farrux2.vercel.app',
    },
  ] satisfies LabRepo[],
};

export function getWorkCaseBySlug(slug: string): WorkCaseStudy | undefined {
  return siteConfig.work.find((item) => item.slug === slug);
}

export function getServiceConfigBySlug(
  slug: string
): ServiceItemConfig | undefined {
  return siteConfig.services.find((item) => item.slug === slug);
}
