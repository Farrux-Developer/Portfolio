# Architectural Decisions (`DECISIONS.md`)

1. **Multilingual Routing Strategy (`next-intl` with `localePrefix: 'as-needed'`)**
   - **Decision**: Serve English (`en`) cleanly at `/` and `/work/...`, Russian (`ru`) at `/ru/...`, and Uzbek (`uz`) at `/uz/...` using `next-intl` v4 + Next.js App Router `generateStaticParams`.
   - **Rationale**: The prior client-side `LanguageProvider` rendered English-only HTML at first byte and swapped strings only after JS hydration, harming RU/UZ organic search indexing and causing CLS/flash-of-untranslated-text. Static App Router locale segments deliver complete localized `<title>`, `<meta description>`, `hreflang` alternates, JSON-LD, and HTML per locale.
   - **Compatibility**: Preserved 308 permanent redirects from legacy `/projects` and `/projects/:slug` paths to `/work` and `/work/:slug`.

2. **Fonts & Uzbek/Cyrillic Glyph Coverage**
   - **Decision**: `Plus_Jakarta_Sans`, italic `Playfair_Display` and `JetBrains_Mono` through `next/font/google`, plus a self-hosted Cyrillic cut of Manrope for Russian text. Only the Latin files are preloaded, and the Cyrillic one on `/ru`.
   - **Rationale**: Plus Jakarta Sans has no basic Cyrillic, so Russian pages used to fall back to a system font. Manrope has the same proportions. The other subsets stay behind their `unicode-range` and load only when a page needs them.

3. **Strict Truthfulness & `PRICING_PUBLIC` Feature Flag**
   - **Decision**: Default `NEXT_PUBLIC_PRICING_PUBLIC=false` in `config/pricing.config.ts` and omit all fabricated metrics and testimonials.
   - **Rationale**: Unapproved package numbers, fake response times, or invented quotes violate truthfulness rules. Keeping pure pricing/estimate math cleanly decoupled in `config/pricing.config.ts` allows instant activation via a single env flag once Farrux confirms final rates, while still rendering real step-by-step scope selection and package tiers (`"Get a quote"` / `"По запросу"` / `"So‘rov bo‘yicha"`).

4. **Security & Order Delivery Pipeline (`app/actions/order.ts`)**
   - **Decision**: Implement a Server Action pipeline with Zod validation, honeypot field, optional Cloudflare Turnstile verification, Upstash Redis (with in-memory sliding-window fallback) rate limiting, HTML-escaped Telegram Bot API messages (`parse_mode: 'HTML'`), direct delivery to `farruxwebsitedeveloper@gmail.com` with prefilled mailto links, one-click brief copying, and optional standard SMTP (nodemailer).
   - **Rationale**: Ensures `/order` works cleanly across zero-config previews and full production environments without exposing secrets, leaking PII in server logs, or crashing when optional third-party credentials are absent.

5. **Real Screens and Their Drawings**
   - **Decision**: Show screenshots of the live projects, and trace each one as SVG data in `components/draft`. No canvas or WebGL. The 3D house follows the same rule, see 11.
   - **Rationale**: The drawings carry the idea of the site and weigh a few kilobytes. A 3D scene would need a large library before it could show anything. The budget is a mobile Lighthouse performance score of 95 or more on every page.

6. **CSS First for Motion**
   - **Decision**: Reveals, the opening of the hero and page changes are CSS. Motion's hooks are used for two things: springs and scroll progress. They write CSS variables instead of React state.
   - **Rationale**: The first screen moves before any script has loaded, and React has nothing to render while things move. Animated components from a library would have started after hydration.

7. **Page Changes with the View Transitions API**
   - **Decision**: `components/link.tsx` wraps the localized link and starts a view transition. If the next page takes longer than 450 ms, it appears without animation.
   - **Rationale**: Next.js 15 has no stable support for it. The browser API degrades to a normal navigation where it is missing, and the time limit keeps a slow page from freezing the screen.

8. **An Honest Receipt**
   - **Decision**: The order form says an order was sent only when Telegram or email confirmed it. Otherwise it keeps the draft and offers a ready-to-send email.
   - **Rationale**: Both channels are optional, so a preview without keys must not promise a reply to a message nobody received.

9. **X-ray State Outside React**
   - **Decision**: Whether the X-ray view is on lives in a small module, `lib/xray.ts`, that components read with `useSyncExternalStore`. The look is CSS below one attribute on `<html>`. The measuring tool loads on first use and writes to the DOM directly.
   - **Rationale**: Changing the language replaces the whole document, and React state would be lost with it. One attribute restyles any page without touching a component, and visitors who never press the key don't download the tool.

10. **Ready-Made Image Sizes**
    - **Decision**: Screenshots are plain AVIF and WebP files in every size the site needs, made once by `bun run images`. `next/image` is not used.
    - **Rationale**: Vercel's image service has a monthly quota. When it ran out, every size that was not cached yet answered with `402 Payment Required`, and the pictures disappeared. There are four projects, so a script and 24 small files do the same job without a limit.

11. **An Own Small 3D Model Instead of a 3D Library**
    - **Decision**: The house in the process section is a list of boxes with windows, a camera and a painting order in `lib/house`, written out as SVG paths.
    - **Rationale**: A 3D library is a heavy download for a few boxes. They need little mathematics, about 45 shapes cover any view, and SVG brings themes, the X-ray view, sharp lines and server rendering with it. The limit is the painting order: it works for boxes that do not overlap, so this is not the way to show a detailed scene.
