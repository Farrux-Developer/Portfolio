# Design DNA — Extracted from `CORE-CODE` & Elevated

Source reference inspected live (`https://core-code-rho.vercel.app`) and by source (`Farrux-Developer/CORE-CODE`).

## 1. Visual Signature Extracted from `CORE-CODE`
- **Aesthetic Thesis**: Swiss editorial minimalism with architectural precision — crisp monochrome canvas, fine 60px hairline grid (`opacity: 0.04`), alternating ivory-paper (`#FCFBF9`) and deep obsidian (`#111111`) surface contrast, razor-sharp rectangular rhythm mixed with `rounded-2xl` / `rounded-xl` surfaces, and mixed geometric-sans + italic-serif display typography.
- **Color Tokens**:
  - Light Canvas: `#FFFFFF` (60%) / `#FCFBF9` warm architectural paper card (30%) / `#F4F4F5` hairline surfaces
  - Dark Canvas / Contrast Card: `#0A0A0A` / `#111111` velvet card with `rgba(255,255,255,0.08)` hairlines
  - Ink & Primary Accent: Pure ink `#09090B` (light mode) / Crisp white `#FAFAFA` (dark mode), paired with restrained architectural indigo/cobalt (`#2563EB` light / `#60A5FA` dark) strictly at interactive focus rings and subtle affordances (10% accent discipline)
- **Typography**:
  - Primary Display & Body: `Plus Jakarta Sans` (supports Latin, `latin-ext`, Cyrillic, and Uzbek `oʻ`/`gʻ` cleanly without falling back to system fonts; supersedes raw `Inter`/`Space Grotesk` while retaining the sharp geometric-sans aesthetic).
  - Editorial Serif Italic Accent: `Playfair Display` (italic 400/600, matching `CORE-CODE`'s signature italic display emphasis inside hero/CTA headlines).
  - Monospace Technical Labels & Tabular Numbers: `JetBrains Mono` (`tabular-nums`).
- **Motion Signature**:
  - Subtle cursor-reactive ambient spotlight/radial field on Hero & Showcase only on desktop devices with fine pointer and `hardwareConcurrency >= 6`, strictly disabled on touch/mobile and `prefers-reduced-motion: reduce`.
  - Compositor-only animations (`transform`, `opacity`) with fast settling (`150ms`–`220ms`, `cubic-bezier(0.16, 1, 0.3, 1)`).
  - Zero-latency initial availability: Hero CTA, headline, and primary proof never block behind splash screens or long stagger delays.

## 2. Deliberate Elevations Over `CORE-CODE`
1. **Zero AI Slop**: Removed `//` comment prefixes, `[ BRACKETED ]` fake console labels, fake `0.5s` latency claims, decorative pulsing status dots, and fabricated testimonials (`Александр Власов / Lumina Energy`).
2. **Zero Broken Assets**: Replaced `CORE-CODE`'s missing local `/src/assets/images/...` 404s with real optimized `.avif` + `.webp` Playwright screenshots of **Kinora**, **RepoAudit**, **UMOMAX**, and **CORE-CODE**.
3. **Full Dual-Theme (`light` / `dark`) Parity**: Proper `@custom-variant dark` setup without `!important` CSS hacks or contrast failures.
4. **Full SSR Multilingual Architecture (`en` / `ru` / `uz`)**: Replaced client-side Vite state with `next-intl` App Router SSG (`/`, `/ru`, `/uz`), preserving full hreflang/canonical HTML on first byte.
5. **Conversion Engine (`/order`)**: Replaced `CORE-CODE`'s modal contact stub + Brevo error message with a resilient 5-step keyboard-accessible Order Wizard backed by Server Actions, Zod, Turnstile, rate limiting, Telegram Bot API, and direct delivery to `farruxwebsitedeveloper@gmail.com`.
