# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Primary: prospective client leads who arrive to judge whether Rotsen Mark Acob can deliver WordPress and web-design work, then request a free consultation with project details.
- Secondary: recruiters and employers verifying experience and finding the résumé. They are served without displacing the consultation path.

## Product Purpose

Give visitors one credible place to see real work and start a project conversation. Success is a visitor moving from proof — projects and testimonials — to a completed consultation request; recruiters can independently find the résumé.

## Positioning

A single-page portfolio whose authored content — about copy, projects, categories, testimonials, social links, and SEO metadata — lives in a headless WordPress CMS and is pulled into static output at build time. Visitors filter concrete work backed by client testimonials and submit a consultation request that posts to the owner's WordPress Contact Form 7 inbox, gated by Cloudflare Turnstile when a site key is configured; without one, the form opens the visitor's mail app.

## Operating Context

- Authoring happens in WordPress; the static site has no on-site editing.
- Builds are a single Astro static build and require a reachable WordPress GraphQL endpoint. Static output deploys to Cloudflare Pages.
- Inquiries post from the browser form directly to Contact Form 7 form ID 3, gated by Cloudflare Turnstile when `TURNSTILE_SITE` is configured at build time. Without a site key, the form assembles a `mailto:` message in the visitor's mail app instead.
- The owner maintains site URL, email, résumé link, site-verification keys, Turnstile keys, and optional GraphQL credentials as environment configuration (local `.env` for builds, Pages bindings at runtime).

## Capabilities and Constraints

- One page with About, Portfolio (category-filtered project grid with image lightbox), Testimonials, Contact, a persistent social menu, and a light/dark theme persisted in `localStorage`.
- Stack is fixed by the existing codebase: Astro 5 (static), Tailwind CSS 4 via Vite, Alpine.js, GSAP. Browser-side interactivity stays vanilla/Alpine; build-time data loading stays axios with a cache interceptor. There is no server runtime in this repository.
- Content changes require a fresh build; the axios cache interceptor has no explicit TTL.
- Form delivery is client-side; the Turnstile secret is never bundled and only the public site key reaches static output.
- Explicitly undecided at init: a product-specific accessibility standard, a formal success metric, and a content-update SLA. No visual-world or surface strategy was decided here.

## Brand Commitments

- Name: Rotsen Mark Acob. Public site: `https://www.rotsenacob.com/`.
- No additional voice, logo, or visual constraints were declared as binding during init.

## Evidence on Hand

- Real WordPress-backed portfolio projects and categories, client testimonials with attribution and location, social links, and SEO metadata, loaded by `src/lib/data/*.js`.
- Résumé link and email from environment configuration; consultation service options in `src/components/sections/Contact.astro`.
- Contact Form 7 form ID 3 feedback endpoint at `WP_SITE_URL`; Turnstile site key supplied via `TURNSTILE_SITE`. No Pages Function exists in this repository.
- Proof is limited to what WordPress returns at build time; no customers, benchmarks, pricing, or case studies should be invented.

## Product Principles

1. WordPress is the single source of authored truth; the static site never becomes a second CMS.
2. Proof before pitch: concrete work and client testimonials earn the inquiry.
3. Client leads come first; recruiter needs are served without weakening the consultation path.
4. Contact is direct, low-friction, and protected from abuse.
5. Content, capabilities, and ownership stay stable while visual surfaces change.
