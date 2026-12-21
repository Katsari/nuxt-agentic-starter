# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Nuxt 4 (`app/` directory, TypeScript), Nuxt UI v4 with Tailwind CSS v4, Pinia with Pinia Colada, evlog, and `@nuxtjs/seo` (`nuxt-ai-ready`), deployed on Cloudflare Workers.

## Users

*Template placeholder. Run `$impeccable init` when starting a new product to record primary users, context, and jobs.*

## Product Purpose

Starter template for building fast, accessible web applications on Cloudflare Workers with built-in agent discovery.

## Capabilities and Constraints

- **Performance budget:** Target 98 to 100 across Lighthouse Performance, Accessibility, Best Practices, and SEO.
- **Zero external critical requests:** Fonts (`@nuxt/fonts`) and icons (`@iconify-json/ci`) are bundled locally at build time.
- **Agent discovery:** Publishes `/llms.txt`, `/llms-full.txt`, `.md` page twins, `Accept: text/markdown` negotiation, and `Content-Signal` headers.
- **Edge runtime:** Server routes must run in Cloudflare Workers V8 isolates.

## Product Principles

1. Ship zero unused runtime weight by preferring tree-shakeable libraries and lazy hydration.
2. Keep types and validation shared across `app/`, `server/`, and `shared/` with Zod and TypeScript.
3. Require keyboard navigation, WCAG AA contrast, and `prefers-reduced-motion` support on every page.
4. Keep human UI and machine-readable outputs aligned from the first commit.
