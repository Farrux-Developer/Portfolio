# Farrux Igamberdiev, full-stack developer

My portfolio: selected projects with case studies, and a small order form for website clients.
It is a production Next.js app in three languages, and the code is meant to be read.

**[Open the site](https://portfolio-eaxi.vercel.app)** · [English](https://portfolio-eaxi.vercel.app) · [Русский](https://portfolio-eaxi.vercel.app/ru) · [O‘zbekcha](https://portfolio-eaxi.vercel.app/uz)

![The home page: a website that is half technical drawing and half finished page](docs/preview.webp)

## What to look at

**A page that builds itself.** The hero is a real project, traced as a line drawing. It draws itself lying on a table, stands up, and a line sweeps across that leaves the finished website behind it. You can drag that line with the mouse or a finger, or use the arrow keys. Further down, every project gets up from the table and is built from its own drawing as you scroll.

**Press X.** A line sweeps over the page and leaves its drawing: outlined letters, wireframes and boxes. Point at anything to see its size and font. It works on every page and in both themes, and phones get a button for it. Colours are named by role, so most of it is a second palette. See [`app/xray.css`](app/xray.css).

**Screens that travel.** Open a project, and its screenshot grows from the card into the case study. Go back, and it shrinks into its place again. See [`lib/page-transition.ts`](lib/page-transition.ts).

**A 3D house without a 3D library.** The steps of my process scroll past a house that is measured from above, drawn, built floor by floor and lit. Drag it to look around. The model, the camera and the painting order are less than 400 lines of TypeScript in [`lib/house`](lib/house), and the result is plain SVG that also comes from the server.

**Motion that costs little.** Most of it is CSS. JavaScript only writes a few CSS variables, so React never renders during an animation. Page changes use the browser's View Transitions. Visitors who prefer reduced motion, print the page or block scripts get the finished page. See [`app/motion.css`](app/motion.css) and [`components/motion`](components/motion).

**Three languages, rendered on the server.** English, Russian and Uzbek each have their own addresses, titles, link previews and structured data. Message keys are typed, and a test fails when a translation is missing.

**An order form that does not lose a brief.** The draft survives a reload. The server checks every order again with Zod, and a hidden field, a rate limit and optional Turnstile keep bots out. Orders arrive by Telegram and email. If nothing could be delivered, the visitor gets a ready-to-send email instead of a false success message.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript in strict mode · Tailwind CSS 4 · Motion · next-intl · Zod · Vitest

## Quality

| Check | Result |
| --- | --- |
| Lighthouse, mobile | about 95 to 100 for performance depending on the run, 100 for accessibility and best practices, on every type of page (local production build) |
| Accessibility | no axe violations on any type of page, in light and dark mode and in the X-ray view |
| Layout | no overflow or cut-off text from 320 to 1440 px, in all three languages |

CI runs the type check, the linter, the unit tests and a production build on every pull request.

## Run it

You need [Bun](https://bun.sh) and Node.js 22.

```bash
bun install
bun run dev
```

The site works without any configuration. To receive orders, copy `.env.example` to `.env.local` and fill in what you need. `.env.local` stays out of Git. Production keys belong in the hosting settings.

```bash
bun run check   # types, linter and unit tests
bun run build   # production build
```

## Where things are

| Path | What it holds |
| --- | --- |
| `app/[locale]` | Pages, layout, 404 and link preview image |
| `app/globals.css`, `app/motion.css`, `app/xray.css` | Colours by role, type sizes, shared styles, all animation and the X-ray view |
| `components/draft` | The drawings: the house, the project wireframes, dimension lines and frames |
| `components/motion` | The few parts of the motion that need JavaScript |
| `lib/house` | The 3D house: its model, the camera and the drawing |
| `components/xray`, `lib/xray.ts` | The X-ray view: its key, its state and the measuring tool |
| `components/order`, `lib/order-*`, `app/actions` | The order form and its delivery |
| `components/ui` | Buttons, cards, headings, form fields |
| `config` | Projects, contact details, services and prices |
| `messages` | All text in English, Russian and Uzbek |

More: [design notes](docs/design-dna.md) · [decisions](docs/DECISIONS.md) · [search engines](docs/SEO.md) · [setup](docs/OWNER-SETUP.md)

## Contact

[farruxwebsitedeveloper@gmail.com](mailto:farruxwebsitedeveloper@gmail.com) · [Telegram](https://t.me/farrux_igamberdiev) · [LinkedIn](https://www.linkedin.com/in/farrux-igamberdiev-64186a430)
