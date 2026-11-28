# Farrux Igamberdiev — Full-Stack Developer Portfolio

Production portfolio and website-intake platform built with **Next.js App Router**, **React 19**, **TypeScript (strict mode)**, **Tailwind CSS v4**, **next-intl** (`en`, `ru`, `uz`), and **Zod**.

## Featured Case Studies & Repositories

- **Kinora** — Cinema & series discovery platform (`Next.js`, `React 19`, `PostgreSQL`, `Prisma`, `NextAuth`, `Three.js`, `Lenis`, `Zod`)
- **RepoAudit** — AI-assisted repository architecture auditor (`Next.js`, `TypeScript`, `Tailwind CSS`, `Gemini API`, `Zod`, `Node Test Runner`)
- **UMOMAX** — Multilingual commercial web experience (`React 19`, `TypeScript`, `GSAP`, `Lenis`, `Framer Motion`, `i18next`)
- **CORE-CODE** — Swiss-grid agency design system (`React 19`, `TypeScript`, `Tailwind CSS v4`, `Motion`)

## Configuration & Content Architecture

- `config/index.ts` — Owner profile, contact metadata (`farruxwebsitedeveloper@gmail.com`, `@farrux_igamberdiev`), service definitions, and project repositories.
- `config/pricing.config.ts` — Pricing brackets, timelines, and order estimate calculation logic.
- `messages/{en,ru,uz}.json` — Localized UI copy, case studies, service descriptions, and order wizard labels.
- `lib/order-service.ts` & `app/api/order/route.ts` — Validated, rate-limited website order processing with prefilled mailto generation, clipboard brief copy, direct delivery to `farruxwebsitedeveloper@gmail.com` (`ORDER_TO_EMAIL`), optional standard SMTP (via nodemailer), and optional Telegram Bot alerts.
- `public/Farrux-CV.pdf` — Printable one-page PDF resume linked from the About and hero views.

## Local Development

```bash
bun install
cp .env.example .env.local
bun run dev
```

Run typechecking, unit tests, linting, and production build checks:

```bash
bun run typecheck
npx --yes tsx --test lib/order-and-pricing.test.ts
bun run lint
NODE_ENV=production bun run build
```

## Vercel Deployment Checklist

1. **Configure Environment Variables**: Set `APP_URL`, `NEXT_PUBLIC_APP_URL`, `ORDER_TO_EMAIL=farruxwebsitedeveloper@gmail.com`, and optional SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`) / Telegram / Turnstile / Upstash keys in Vercel.
2. **Deploy via GitHub**: Connect the repository (`Framework Preset: Next.js`) with zero custom build overrides.
3. **Verify Routes & Delivery**: Test `/`, `/work/kinora`, `/order`, `POST /api/order`, `/sitemap.xml`, `/robots.txt`, and `/opengraph-image`.
