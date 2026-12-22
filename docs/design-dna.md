# Design notes

## The idea: drafted, then built

The site shows how a page comes to be. Screens start as line drawings on drafting paper and turn into the finished website. Dimension lines carry the real sizes of the screenshots, and in the process section one house is measured, drawn, built and lit while you scroll.

Everything decorative has to belong to that idea. If it does not measure, draw or build something, it is left out.

## Colour

Colours are named by role in [`app/globals.css`](../app/globals.css), so components never mention a theme.

| Role | Light | Dark | Used for |
| --- | --- | --- | --- |
| `paper` | `#FFFFFF` | `#09090B` | Page background |
| `sheet` | `#FCFBF9` | `#0D0D10` | Raised sections, drawings |
| `card` | `#FFFFFF` | `#141418` | Cards, frames, fields |
| `ink` | `#09090B` | `#FAFAFA` | Headings, main buttons |
| `accent` | `#2563EB` | `#60A5FA` | Drawings, focus, links in motion |

`data-tone="ink"` switches a section to the dark set in both themes. The accent stays rare: it marks lines, not surfaces.

## Type

- **Plus Jakarta Sans** for text and headings. Russian uses **Manrope**, which has Cyrillic letters and the same proportions.
- **Playfair Display**, italic only, for the `<em>` part of a heading. It is the one flourish.
- **JetBrains Mono** for measurements, addresses and code.

Headings are one message with an `<em>` inside, so translators decide where the emphasis falls.

## Motion

All of it lives in [`app/motion.css`](../app/motion.css), which starts with a list of the available reveals.

1. **Nothing waits for JavaScript at the top of a page.** Those elements carry `data-shown` from the server and move at first paint. Further down, an observer adds it.
2. **Finished is the default.** Hidden starting states exist only below `html[data-motion="on"]`. With reduced motion, in print, without scripts or when scripts fail to load, the page is complete.
3. **Move with `transform` and `opacity`.** Drawings also use `stroke-dashoffset`. Nothing animates layout, apart from questions that open.
4. **React does not render during an animation.** Components write `--built` and similar variables, and CSS does the rest.
5. **The visitor can take over.** The hero line can be dragged or moved with the arrow keys, and stays where it is left. The house turns when it is dragged. Hovering never moves anything the visitor has set, and scrolling with a finger never grabs anything.
6. **A screen is one object.** Mark the element around a project's screens with `data-project`, and they fly between pages instead of disappearing and coming back.

## Depth

Paper lies on a table, finished things stand up. That is the only 3D story, and it is told three times.

1. **The hero** gets up while it is being traced. Paper, screen and phone then stand at different depths and lean with the mouse.
2. **Projects** do the same while scrolling, with a CSS `view()` timeline. Browsers without it show them standing.
3. **The house** in the process section is a real model in [`lib/house`](../lib/house). `drawHouse(progress, turn)` returns the shapes of one view from back to front, and [`house-story.tsx`](../components/motion/house-story.tsx) writes them into existing SVG elements. It only draws when something changes.

`data-tilt` makes an element lean towards the mouse. The side under the mouse comes closer, so the edge never slips away from it. Cards have it already.

## The X-ray view

`X` turns any page into its own drawing. [`app/xray.css`](../app/xray.css) does it below `html[data-xray]`, and components don't know about it.

1. **Two colours.** Every colour role becomes either drafting paper or the accent, so new components are covered as long as they use the roles.
2. **Large headings become outlines.** Text you read stays solid.
3. **Screens go back to their drawings.** Any other picture becomes a crossed box, the usual sign for an image in a wireframe.
4. **It is optional.** There is a button for touch screens, `Esc` leaves, and the key can be turned off for people who use speech input.

## Adding a project

1. Add it to `config/index.ts`, and its text to all three files in `messages/`.
2. Save two screenshots in `public/images/work/`: `<slug>-desktop` at 1440×900 and `<slug>-mobile` at 390×844, each as `.avif` and `.webp`. Then run `bun run images` for the smaller copies. A test names any file that is missing.
3. Measure the desktop screenshot and add its drawing to `components/draft/wireframes.ts`. TypeScript asks for it, and a test checks that it stays inside the screen.
