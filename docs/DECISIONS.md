# Architectural Decisions (`DECISIONS.md`)

1. **Multilingual Routing Strategy (`next-intl` with `localePrefix: 'as-needed'`)**
   - **Decision**: Serve English (`en`) cleanly at `/` and `/work/...`, Russian (`ru`) at `/ru/...`, and Uzbek (`uz`) at `/uz/...` using `next-intl` v4 + Next.js App Router `generateStaticParams`.
   - **Rationale**: The prior client-side `LanguageProvider` rendered English-only HTML at first byte and swapped strings only after JS hydration, harming RU/UZ organic search indexing and causing CLS/flash-of-untranslated-text. Static App Router locale segments deliver complete localized `<title>`, `<meta description>`, `hreflang` alternates, JSON-LD, and HTML per locale.
   - **Compatibility**: Preserved 308 permanent redirects from legacy `/projects` and `/projects/:slug` paths to `/work` and `/work/:slug`.

2. **Fonts & Uzbek/Cyrillic Glyph Coverage**
   - **Decision**: Use `Plus_Jakarta_Sans` (`latin`, `latin-ext`, `cyrillic-ext`), `Playfair_Display` (`latin`, `cyrillic`, `italic`), and `JetBrains_Mono` (`latin`, `cyrillic`) via `next/font/google` without passing `weight` arrays on variable fonts.
   - **Rationale**: Variable fonts throw runtime crashes in `next/font/google` if explicit `weight` arrays mismatch; omitting `weight` loads variable axes reliably. Pairing `Plus Jakarta Sans` with italic `Playfair Display` preserves `CORE-CODE`'s architectural sans + editorial italic contrast while supporting English, Russian Cyrillic, and Uzbek Latin (`oʻ`, `gʻ`).

3. **Strict Truthfulness & `PRICING_PUBLIC` Feature Flag**
   - **Decision**: Default `NEXT_PUBLIC_PRICING_PUBLIC=false` in `config/pricing.config.ts` and omit all fabricated metrics and testimonials.
   - **Rationale**: Unapproved package numbers, fake response times, or invented quotes violate truthfulness rules. Keeping pure pricing/estimate math cleanly decoupled in `config/pricing.config.ts` allows instant activation via a single env flag once Farrux confirms final rates, while still rendering real step-by-step scope selection and package tiers (`"Get a quote"` / `"По запросу"` / `"So‘rov bo‘yicha"`).

4. **Security & Order Delivery Pipeline (`app/actions/order.ts`)**
   - **Decision**: Implement a Server Action pipeline with Zod validation, honeypot field, optional Cloudflare Turnstile verification, Upstash Redis (with in-memory sliding-window fallback) rate limiting, HTML-escaped Telegram Bot API messages (`parse_mode: 'HTML'`), direct delivery to `farruxwebsitedeveloper@gmail.com` with prefilled mailto links, one-click brief copying, optional standard SMTP (nodemailer), and optional Postgres persistence when `DATABASE_URL` is configured.
   - **Rationale**: Ensures `/order` works cleanly across zero-config previews and full production environments without exposing secrets, leaking PII in server logs, or crashing when optional third-party credentials are absent.

5. **Real Visual Assets & Performance Budget**
   - **Decision**: Capture live screenshots of `kinora-gilt.vercel.app`, `repo-audit-psi.vercel.app`, `umomax-premium-real-m3mk.bolt.host`, and `core-code-rho.vercel.app` using Playwright, optimize with `sharp` into `.avif` and `.webp`, and reserve Three.js/canvas work strictly as idle-loaded, pointer-fine, `hardwareConcurrency >= 6` desktop-only enhancement with clean CSS/SVG fallback.
   - **Rationale**: Guarantees crisp visual authenticity across `/`, `/work/[slug]`, and case studies while hitting Lighthouse Performance >= 95 and LCP <= 1.8s on mobile.
