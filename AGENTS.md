# Repository Guidelines

## Project Overview

Single-page portfolio for Rotsen Mark Acob (`https://www.rotsenacob.com/`) built with **Astro** (static output), **Tailwind CSS 4** (via `@tailwindcss/vite`), and WordPress as a headless CMS. All copy — about text, portfolio, projects, employment, testimonials, social links, SEO metadata — is fetched from WordPress GraphQL **at build time**. Static output goes to `dist/` for Cloudflare Pages; the contact form POSTs directly to Contact Form 7 with Turnstile (handled client-side in `src/scripts/form.js`).

## Architecture & Data Flow

- `src/pages/index.astro` — the only page. Loads all data in parallel (`Promise.all`) and renders `src/layouts/Layout.astro` + one component per section.
- `src/layouts/Layout.astro` — HTML shell: head/meta/JSON-LD, fonts, inline dark-mode init, Turnstile script, bundled client script import, Header/Footer, `<slot>` for sections.
- `src/components/` — `Header.astro`, `Footer.astro`, `SheetHead.astro` (shared section heading), and `sections/{About,Portfolio,Projects,Employment,Testimonials,Contact}.astro`. One section = one module; pass data in as props, do not fetch inside section components.
- `src/lib/data/*.js` — build-time loaders (default-export async functions, same names/queries as before the Astro migration): `site`, `portfolio`, `category`, `projects`, `employment`, `testimonials`, `social`. `navigation.js` is a static array imported directly by `Header.astro`.
- `src/lib/graphql-client.js` — shared WPGraphQL helper (`graphqlRequest`, `graphqlPaginate`) using axios + cache interceptor, optional Basic auth from env. Add auth/timeout handling here, not in loaders. Loaders catch errors, `console.error`, and return safe defaults so a failed fetch still builds with empty sections.
- `src/lib/env.js` — dotenv loader exporting config keys. `astro.config.mjs` also loads dotenv and derives the allowed WP image host from `WP_SITE_URL` (`image.remotePatterns`/`domains`); keep remote images pointed at that host or `<Image>` will reject them.
- `src/lib/sanitize.js` — `sanitize()` (strips all tags via `sanitize-html`) and `truncate()` helpers used by sections.
- `src/pages/sitemap.xml.ts` — endpoint emitting `/sitemap.xml` (single URL). `public/robots.txt` is copied verbatim, as is everything else in `public/`.
- Images use `astro:assets` (`<Image>`, `getImage`) optimized to WebP at build time into `dist/_astro/`. Remote images must have explicit `width`/`height` or `inferSize`.
- **Alpine in Astro:** avoid `{...}` and template-literal `${...}` inside attribute strings (Astro parses braces as expressions). Register state in `src/scripts/alpine.js` (`siteHeader`, `filterNav`, `filterPortfolio`, `projectRail`, `socialFooter`) and use brace-free bindings (`x-bind:class`, string concatenation).

## Key Directories

- `src/pages/` — routes (`index.astro`, `sitemap.xml.ts`).
- `src/layouts/`, `src/components/sections/` — layout and section modules (see above).
- `src/lib/` — data loaders + GraphQL client + env + sanitize/truncate.
- `src/scripts/` — browser JS bundled by Vite via the `<script>` import in `Layout.astro`: `main.js` (entry), `alpine.js`, `gsap.js` (Flip filtering, ScrollTrigger timeline), `lightbox.js` (VenoBox), `form.js` (CF7 submit), `app.js` (theme switch sync, sheet tracking).
- `src/styles/` — `global.css` (Tailwind v4 CSS-first entry: `@theme`, plugins, custom variant, `@source`), `base.css`, `components.css`, `utilities.css`.
- `public/` — static assets copied verbatim (`_headers`, favicon, `images/`, `robots.txt`).
- `dist/`, `.astro/` — generated, gitignored. Never edit by hand.

## Development Commands

```bash
npm install
npm run build     # astro build -> dist/
npm run dev       # astro dev (http://localhost:4321)
npm run preview   # serve dist/ locally (astro preview daemon; stop with `npx astro preview stop`)
npm run clean     # rm -rf dist .astro .cache
npx prettier --write .   # no format script; invoke Prettier directly
```

A build requires `WP_SITE_URL` reachable; GraphQL failures leave sections empty but do not fail the build. `astro dev` does not need the TLS workaround the old Eleventy setup used unless WP origin certs fail locally.

## Code Conventions

- ESM everywhere (`"type": "module"`). No TypeScript in app code (`.astro` frontmatter + `.js` modules).
- Formatting (Prettier in `package.json`): no semicolons, single quotes, 2-space indent, `trailingComma: "es5"`, `htmlWhitespaceSensitivity: "ignore"`. Exception: `src/scripts/form.js` historically uses double quotes/semicolons in places — don't churn it.
- `src/lib/data/site.js` output keys are snake_case (`google_site_verification`, `turnstile_site_key`, `wp_site_url`, `email_address`) — preserve them, components depend on them.
- Sections are props-driven presentational components. Fetch data only in `src/pages/index.astro` (or a loader under `src/lib/data/`).
- CSS is Tailwind v4 CSS-first in `src/styles/global.css`. No `tailwind.config.js`, no PostCSS config (Vite plugin handles it).
- Browser state: Alpine stores/data in `src/scripts/alpine.js` plus inline `x-data` names (no inline `{...}` objects — see Alpine note above). Dark mode: `localStorage.theme` + `.dark` class on `<html>`.

## Environment

`.env` (gitignored) loaded via dotenv. Required: `WP_SITE_URL` (also used for image allow-list), `SITE_URL` (falls back to `https://www.rotsenacob.com`), `EMAIL_ADDRESS`, `TURNSTILE_SITE`. Optional: `GOOGLE_SITE_VERIFICATION`, `MICROSOFT_SITE_VERIFICATION`, `RESUME`, and the `WP_GRAPHQL_USER` + `WP_GRAPHQL_APP_PASSWORD` pair (both or neither) for Basic auth. Secrets are build-time only; only public keys (`turnstile_site_key`) reach templates.

## Testing & QA

No test suite exists. Verification is `npm run build` plus manual browser inspection (`npm run dev` / `npm run preview`): check all six `data-sheet` sections render, portfolio filter and dark toggle work, and images have no broken (zero-width) natural sizes. Do not add a test framework without an explicit request.
