# Farrux — Full-Stack Developer Portfolio

Production-ready personal portfolio built with **Next.js App Router**, **React 19**, **TypeScript (strict mode)**, **Tailwind CSS v4**, **Framer Motion (`motion`)**, **shadcn/ui**, **Magic UI**, **Aceternity UI**, **next-themes** (dark default `#0F172A`), and **React Hook Form + Zod**.

## Featured Repositories

- **UMOMAX** — Multilingual commercial showcase (`React`, `GSAP`, `Lenis`, `i18next`)
- **KINORA** — Full-stack cinema discovery engine (`Next.js`, `PostgreSQL`, `Prisma`, `NextAuth`, `Three.js`, `Zod`)
- **RepoAudit** — AI-assisted repository architecture auditor (`TypeScript`, `Next.js`, `Gemini API`)
- **Play-Learn** — Offline-capable EdTech workspace (`Next.js`, `Three.js`, `Rough.js`, `IndexedDB`, `Vitest`, `axe-core`)

## Content Editing (`[EDIT ME]` Markers)

All copy, projects, case studies, skills, experience, testimonials, and social links live in `config/index.ts` and `config/i18n.ts`:

- Search for `[EDIT ME]` across `config/` to replace placeholder business KPIs, company names, endorsements, contact email, and CV/portrait assets.
- `content/blog/*.mdx` — Engineering articles rendered statically via `react-markdown`.
- `public/Farrux-CV.pdf` — Replace with your latest exported PDF resume.
- `public/images/farrux-portrait.svg` — Replace with your real portrait photo and update `about.photoUrl`.

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Run tests, linting, and production build checks:

```bash
npx --yes tsx --test lib/portfolio.test.ts
npm run lint
npm run build
```

## 5-Step Vercel Deployment Checklist

1. **Customize `config/index.ts` & `config/i18n.ts`**: Fill in every `[EDIT ME]` marker, confirm your LinkedIn/email links, and place your PDF resume at `public/Farrux-CV.pdf`.
2. **Push to GitHub**: Commit your clean codebase (`git add . && git commit -m "feat: portfolio upgrade"`).
3. **Import in Vercel**: Select your repository (`Framework Preset: Next.js` — zero extra build configuration required).
4. **Configure `APP_URL`**: Add `APP_URL=https://your-domain.vercel.app` in Vercel Environment Variables so `sitemap.xml`, `robots.txt`, and OpenGraph tags resolve accurately.
5. **Verify Live Lighthouse & Routes**: Audit `/` and `/projects/kinora` in Lighthouse and check `/sitemap.xml`, `/robots.txt`, and `/opengraph-image`.
