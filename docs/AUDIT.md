# Phase 0 Audit & Competitive Reconnaissance (`AUDIT.md`)

## 1. Live Production Inspection (`https://portfolio-farrux2.vercel.app/`)
- **HTTP Status**: `HTTP/2 302` redirect to `https://vercel.com/sso-api?...` with `x-robots-tag: noindex`.
- **Root Cause**: Vercel Deployment Protection is enabled on the Production environment. Crawlers (Google, Yandex, AI bots) and external visitors cannot read or index the live deployment. Added as P0 item in `docs/OWNER-TODO.md`.

## 2. GitHub Repository & Profile Verification (`github.com/Farrux-Developer`)
All repositories verified via GitHub REST API (`fork: false` on every public repository):
- **Primary Featured Case Studies**:
  1. `Kinora` (`https://kinora-gilt.vercel.app/` — HTTP 200): Next.js 16.2.10, React 19, Prisma 7 (`@prisma/adapter-pg`, `User` & denormalized `ListItem` PostgreSQL schema), NextAuth v5 beta (`bcryptjs`), `server-only` + Zod TMDB service, `@react-three/fiber` + Drei + Lenis.
  2. `RepoAudit` (`https://repo-audit-psi.vercel.app` — HTTP 200): Next.js App Router, Tailwind v4, `@google/genai`, Zod, `react-markdown`, `node:test` (`lib/audit-engine.test.ts`). Real workspace modules: `RepoIntakePanel`, `OverviewDashboard`, `FindingsView`, `RiskAndIntentionalityView`, `RoadmapView`, `RefactorCardDrawer`, `HonestReadmeView`, `InterviewPrepView`.
  3. `UMOMAX` (`https://umomax-premium-real-m3mk.bolt.host` — HTTP 200): Vite + React 19 + TypeScript turnkey real-estate showcase in Uzbekistan (Tashkent, Samarkand, Fergana). Uses MUI + Emotion, GSAP ScrollTrigger + Lenis inertia, `i18next` multilingual dictionaries, `@fontsource/manrope` & `@fontsource/playfair-display`.
  4. `CORE-CODE` (`https://core-code-rho.vercel.app` — HTTP 200): Visual DNA reference (`Space Grotesk` / `Playfair Display` italic / Swiss hairline grid, monochrome `#FFFFFF` + `#FCFBF9` + `#111111` velvet surface rhythm). Known defects fixed in redesign: two broken `/src/assets/images/*.jpg` 404s, fabricated testimonial cards, fake `0.5s` claim, and unlocalized client-side modal contact form.
- **Lab / Secondary Repositories**:
  - `Admin-panel` (`https://admin-panel-farrux2.vercel.app`): Next.js 16.2.10 + Three.js + Recharts + Zustand + `jose` + `bcryptjs`.
  - `Vue-app` (`https://vue-app-farrux2.vercel.app`): Vue 3.5.34 + Vite CRUD interface.
- **GitHub README Domain Capabilities**:
  - Insurance Platforms (`Payme` / `Click` payment integration, complex form validation).
  - Data Portals & Automation (Excel parsing -> relational SQLite synchronization).
  - UI/UX & Animations (glitch effects, custom cursor tracking, spatial transforms).

## 3. Codebase & Lighthouse Baseline (`http://localhost:3000` before redesign)
- **Lighthouse Baseline** (`docs/audit/baseline.report.json`):
  - Performance: **66** (`FCP 1.3s`, `LCP 1.3s`, `TBT 21,300 ms` [dev build + client typing loop], `SI 5.1s`, `CLS 0`)
  - Accessibility: **96** (`color-contrast` violation on muted slate text)
  - Best Practices: **100**
  - SEO: **83** (`meta-description`, `robots-txt` checks in baseline audit)
- **Architectural & Truthfulness Gaps Found in Current Repo**:
  1. Locale switcher (`us`/`ru`/`uz`) ran entirely in client `LanguageProvider`, meaning RU and UZ search crawlers received English HTML only without true `/ru` and `/uz` URLs or `hreflang` alternates.
  2. `UMOMAX` & `RepoAudit` descriptions were inaccurate/generic compared to actual shipped repositories (`UMOMAX` is turnkey real estate; `RepoAudit` is AppSec & Portfolio Readiness Studio).
  3. Unverified/placeholder testimonials, calculator pricing, and `[EDIT ME]` markers appeared directly in public copy instead of strict `PRICING_PUBLIC` gating and omitted fake testimonials.
  4. Contact flow lacked a multi-step **Order a Website** intake (`/order`), Turnstile bot guard, rate limiting, Telegram Bot HTML alerts, or structured direct email notifications.
  5. `/.env.example` accidentally held a raw credential string instead of clean variable placeholders.
