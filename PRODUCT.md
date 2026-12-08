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

A single-page portfolio whose authored content — about copy, projects, categories, testimonials, social links, and SEO metadata — lives in a headless WordPress CMS and is pulled into static output at build time. Visitors filter concrete work backed by client testimonials and submit a spam-protected consultation request that reaches the owner's WordPress Contact Form 7 inbox.

## Operating Context

- Authoring happens in WordPress; the static site has no on-site editing.
- Builds run assets first, then Eleventy, and require a reachable WordPress GraphQL endpoint. Static output deploys to Cloudflare Pages.
- Inquiries travel from the browser form through a Cloudflare Pages Function to Contact Form 7 form ID 3, gated by Cloudflare Turnstile.
- The owner maintains site URL, email, résumé link, site-verification keys, Turnstile keys, and optional GraphQL credentials as environment configuration (local `.env` for builds, Pages bindings at runtime).

## Capabilities and Constraints

- One page with About, Portfolio (category-filtered project grid with image lightbox), Testimonials, Contact, a persistent social menu, and a light/dark theme persisted in `localStorage`.
- Stack is fixed by the existing codebase: Eleventy 3, Tailwind CSS 4, Alpine.js, GSAP, esbuild, Cloudflare Pages Functions. Browser-side interactivity stays vanilla/Alpine; data loading stays axios with cache interceptor, never `eleventy-fetch`.
- Content changes require a fresh build; the axios cache interceptor has no explicit TTL.
- The Pages Function owns form delivery and secrets; the static bundle exposes only public keys.
- Explicitly undecided at init: a product-specific accessibility standard, a formal success metric, and a content-update SLA. No visual-world or surface strategy was decided here.

## Brand Commitments

- Name: Rotsen Mark Acob. Public site: `https://www.rotsenacob.com/`.
- No additional voice, logo, or visual constraints were declared as binding during init.

## Evidence on Hand

- Real WordPress-backed portfolio projects and categories, client testimonials with attribution and location, social links, and SEO metadata, loaded by `src/_data/*.js`.
- Résumé link and email from environment configuration; five consultation service options in `src/_includes/partials/contact.njk`.
- Live contact pipeline in `functions/api/contact.js` (Turnstile verification, Contact Form 7 submission, redirect to `SITE_URL`).
- Proof is limited to what WordPress returns at build time; no customers, benchmarks, pricing, or case studies should be invented.

## Product Principles

1. WordPress is the single source of authored truth; the static site never becomes a second CMS.
2. Proof before pitch: concrete work and client testimonials earn the inquiry.
3. Client leads come first; recruiter needs are served without weakening the consultation path.
4. Contact is direct, low-friction, and protected from abuse.
5. Content, capabilities, and ownership stay stable while visual surfaces change.
