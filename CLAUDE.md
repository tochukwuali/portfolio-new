# Portfolio: Tochukwu Ali

Personal portfolio for Tochukwu Ali, software engineer (TypeScript, React, Next.js, Node.js, GraphQL, PostgreSQL). Currently a plain static site: no build step, no dependencies.

## Structure

- `public/`: everything that gets published; nothing outside it is served
- `public/index.html`: home page (hero, what I bring, selected work, writing, where I've worked, about with key numbers and KCNA, contact, footer)
- `public/articles/`: one HTML page per article
  - `payment-gateway.html`: "Building a payment gateway that charges once"
  - `cover-art-generator.html`: "A cover for every song, without a template" (case study)
  - `tracing-collector.html`: "Building a tracing collector that expects spans out of order"
  - `open-source-communities.html`: "Building thriving open source communities via technical writing"
- `public/assets/css/styles.css`: theme tokens, components, animations, mobile rules
- `public/assets/js/main.js`: theme toggle (remembered in localStorage), mobile menu (below 768px; its markup is repeated in every page), payment lifecycle demo, copy-email button, WAT clock
- `public/assets/img/`: project screenshots (WebP), shown in greyscale, colour on hover
- `public/favicon.svg`, `favicon.ico`, `apple-touch-icon.png`: TA monogram; the SVG inverts in dark mode
- `wrangler.jsonc`: Cloudflare Workers static assets config, publishes `public/`
- `UNVIBE.md`: design rules this site follows. Read it before changing the design.

## Design rules (short version; see UNVIBE.md)

- Black and white only. Theme tokens live on `.t-dark` and `.t-light` in `styles.css` (`--bg`, `--surface`, `--text`, `--muted`, `--line`, `--line-strong`, `--accent`, `--on-accent`, `--slot`, `--tint`, `--ink-card`). Use the tokens, never raw hex in markup.
- Fonts: Newsreader (headings and body) and IBM Plex Mono (dates, labels, notes). Two families, weights 400 and 500.
- Every text/background pair must pass WCAG 2.2 AA. Calculate ratios, don't eyeball them.
- No gradients, no eyebrow labels, no `·` chips, no thick side borders, no `01/02/03` numbering. Exception: the mobile menu, which is modelled on sheddy.xyz at the author's request (numbers, small uppercase labels, 520–620ms wipe).
- Motion: 150–400ms, opacity and transform only, removed under `prefers-reduced-motion`. Scroll reveals use `animation-timeline: view()` inside `@supports`, so unsupported browsers just show the content.
- Tap targets at least 44×44px. No horizontal scroll at 390px.

## Placeholders still to fill

Search for `[` in the HTML:

- None left in the HTML
- `cover-art.svg` is an illustration; replace with real covers from the app when available

## Known content notes

- Open source article is kept verbatim from the original post, including two typos the author may want to fix: "It is therefore follows" and "Such a good technical should".
- Payment gateway article: the opening "real need" and some implementation details (amounts in minor units, row locking, idempotency key retention, short FX lock) were drafted and need the author's confirmation.
- Cover art case study and tracing collector article: drafted by Claude from the project descriptions and the public `traced` brief, without seeing the code. Motivation, design decisions and trade-offs need the author's confirmation.

## Next steps (planned)

1. Move to Astro: one layout for header/footer, pages for home and each article, content collections for projects and writing (Markdown/MDX), React islands for the theme toggle and payment demo, `astro:assets` for images.
2. Self-host fonts (Fontsource or local files, `font-display: swap`, preload the display face) instead of Google Fonts.
3. Deploy to Cloudflare Workers (static assets) from GitHub; custom domain is on Cloudflare.
4. Add a designed 404 page, social share image and RSS for writing.

## Running locally

Any static server works, for example `python3 -m http.server 3000 -d public` or the VS Code Live Server extension, then open `index.html`.
