# Farrux — Developer Portfolio

Production-ready personal portfolio built with **Next.js App Router**, **React 19**, **TypeScript (strict mode)**, **Tailwind CSS v4**, and **Framer Motion (`motion`)**.

## Content Editing

All portfolio copy, projects, skills, work history, testimonials, and social links live in a single typed file:

- `config/index.ts` — Search for `[EDIT ME]` markers to swap in your real repositories, metrics, bio, and contact details.
- `content/blog/*.mdx` — Add or edit Markdown/MDX engineering articles.
- `public/Farrux-CV.pdf` — Replace with your latest exported PDF resume.
- `public/images/farrux-portrait.svg` — Replace with your portrait image and update `about.photoUrl` in `config/index.ts`.

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Run unit tests and checks:

```bash
npx --yes tsx --test lib/portfolio.test.ts
npm run lint
npm run build
```

## 5-Step Vercel Deployment Checklist

1. **Customize `config/index.ts`**: Replace every `[EDIT ME]` marker, verify `github.com/Farrux-Developer` project links, and place your real resume at `public/Farrux-CV.pdf`.
2. **Push to GitHub**: Commit all changes to a clean repository (`git init && git add . && git commit -m "feat: portfolio launch"`).
3. **Import in Vercel**: Connect the repository in Vercel (`Framework Preset: Next.js`, zero extra build config needed).
4. **Configure Environment Variables**: Set `APP_URL` to your production domain (e.g. `https://farrux.dev`) so `sitemap.xml`, `robots.txt`, and OpenGraph tags resolve to your live URL.
5. **Verify Live Lighthouse & Metadata**: Run a Lighthouse audit on your deployed Vercel URL and inspect `/sitemap.xml`, `/robots.txt`, and `/opengraph-image` in a social card validator.
