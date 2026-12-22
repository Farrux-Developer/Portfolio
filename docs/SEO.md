# SEO, Structured Data & Multilingual Indexing Architecture

## 1. Locale URLs & `hreflang` Matrix
- Default locale `en` (`localePrefix: 'as-needed'`): `/`
- Russian locale `ru`: `/ru`
- Uzbek locale `uz`: `/uz`
- Every indexable page emits `<link rel="canonical">` and `<link rel="alternate" hreflang="en|ru|uz|x-default">` pointing to the canonical `APP_URL` origin.
- `app/sitemap.ts` outputs every static route (`/`, `/work`, `/services`, `/order`, `/about`, `/privacy`), all case studies (`/work/[slug]`), and all service pages (`/services/[slug]`) with `alternates.languages` (`en`, `ru`, `uz`).

## 2. Structured Data (JSON-LD) Policy
- **Home (`/`, `/ru`, `/uz`)**: `Person` (Farrux Igamberdiev, `sameAs` verified profiles, `address` Tashkent, `knowsAbout`) + `WebSite` (localized `inLanguage`).
- **Services (`/services/[slug]`)**: `ProfessionalService` + `Service` (areaServed: Worldwide / Uzbekistan / CIS, provider reference to `Person`, zero fake `AggregateRating` or `Review`).
- **Case Studies (`/work/[slug]`)**: `SoftwareSourceCode` / `CreativeWork` (`codeRepository`, `programmingLanguage`, `author`, live URL) + `BreadcrumbList`.
- **FAQ Sections**: Clean semantic disclosure accordions (`<details>` / accessible buttons) + `FAQPage` JSON-LD where on-page questions match structured Q&A verbatim.

## 3. Crawling, Security & Domain Hygiene
- `app/robots.ts`: allows `/`, disallows `/api/` and `/admin`, references `${APP_URL}/sitemap.xml`.
- Legacy routes `/projects` and `/projects/[slug]` permanently redirect (`308`) to `/work` and `/work/[slug]` in `next.config.ts`.
- `lib/site-url.ts` decides the public address: `APP_URL` first, then the production domain Vercel reports. A localhost value is ignored on Vercel.
- `app/[locale]/opengraph-image.tsx` draws one link preview per language at build time.
