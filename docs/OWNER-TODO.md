# Owner Action Items (`TODO(owner)`)

This file lists every item that cannot be invented, verified automatically from public sources, or provisioned without Farrux Igamberdiev's access and confirmation.

## 1. Deployment & Visibility Blockers (High Priority)
- [ ] **Disable Vercel Deployment Protection on Production (`portfolio-farrux2.vercel.app`)**: Verified via `curl -sI https://portfolio-farrux2.vercel.app/` returning `HTTP/2 302` to `vercel.com/sso-api` with `x-robots-tag: noindex`. Visitors and search engines cannot index or view the production site until Vercel Deployment Protection is restricted to Preview Deployments only.
- [ ] **Connect a custom domain (`APP_URL` / canonical)**: Replace the preview `.vercel.app` domain with your dedicated custom domain (e.g. `farrux.dev` or `farruxigamberdiev.uz`) in Vercel Project Settings and set `APP_URL` in `.env` so `sitemap.ts`, `robots.ts`, canonical URLs, and 308 redirects point to the canonical domain.
- [ ] **Submit sitemap & verify ownership**: Connect Google Search Console and Yandex Webmaster once Deployment Protection is disabled and submit `/sitemap.xml`.

## 2. Credentials & Notifications for `/order`
Configure these environment variables in Vercel / AI Studio Secrets (refer to `docs/OWNER-SETUP.md` for step-by-step setup):
- [ ] `TELEGRAM_BOT_TOKEN` & `TELEGRAM_CHAT_ID` — instant HTML order alerts directly to your Telegram.
- [ ] `ORDER_TO_EMAIL` (defaults to `farruxwebsitedeveloper@gmail.com`), optional `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` — notifications to `farruxwebsitedeveloper@gmail.com` via mailto link and optional standard SMTP.
- [ ] `TURNSTILE_SITE_KEY` & `TURNSTILE_SECRET_KEY` — Cloudflare Turnstile bot protection on `/order`.
- [ ] `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` — persistent distributed rate limiting across serverless instances (in-memory rate limit fallback runs when unset).
- [ ] `DATABASE_URL` (optional) — PostgreSQL connection string if you want every submitted order persisted alongside Telegram & email notifications.

## 3. Identity, Social Proof & Unverified Metrics
Search for `TODO(owner)` across the codebase to replace any gated/hidden placeholders with real, verifiable numbers:
- [ ] **Confirm Russian spelling of full name**: Currently rendered as **Фаррух Игамбердиев** (from English **Farrux Igamberdiev**).
- [ ] **Phone exposure preference**: Confirmed phone `+998 33 303 03 40` from your GitHub profile README. Currently rendered ONLY behind `tel:` / WhatsApp links (never raw plain text in HTML). Confirm if you want WhatsApp, `tel:`, or Telegram DM only.
- [ ] **Public Pricing (`PRICING_PUBLIC`)**: Package and calculator starting prices are disabled behind `NEXT_PUBLIC_PRICING_PUBLIC=false` (`"Get a quote"` / `"По запросу"` / `"So‘rov bo‘yicha"`) so no unapproved rates are published. Review `config/pricing.config.ts` (`USD_TO_UZS_RATE`, base package rates, tier multipliers, add-on fees), confirm real figures, and set `NEXT_PUBLIC_PRICING_PUBLIC=true` when ready.
- [ ] **Real Experience Timeline & Case Study KPIs**: Add verified production metrics (MAU, conversion delta, turnaround time, real years of commercial experience, employer/client names) where `TODO(owner)` markers appear.
- [ ] **Real Client Testimonials**: Currently omitted completely (zero fabricated quotes). Add real attributable quotes with client name, role, company, and measurable outcome when ready.
- [ ] **Real Portrait & Exported CV PDF (`public/Farrux-CV.pdf`)**: Replace placeholder CV/avatar references with your exported PDF resume and authentic headshot/portrait if desired on `/about`.
- [ ] **Insurance Platform & Data Portal Case URLs**: Your GitHub README highlights Insurance Platforms (Payme/Click) and Data Portals (Excel -> SQLite) with `#` placeholder links. Attach real demo/repo URLs or anonymized client permission before linking them as standalone case studies.
