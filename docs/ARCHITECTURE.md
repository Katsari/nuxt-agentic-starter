# Architecture and conventions

Read this before adding pages, stores, API routes, or Cloudflare bindings.

## Directory boundaries

- `app/` holds Vue application code (`~` and `@` aliases):
  - `composables/` holds SSR-safe composables (`useAppSeo`, `useApiFetch`). Never call Nuxt composables at module top level or store request-scoped data in a module-level `ref()`.
  - `stores/` holds Pinia Setup Stores (`defineStore('name', () => { ... })`).
  - `queries/` holds Pinia Colada query options (`defineQueryOptions`).
  - `components/` holds `<script setup lang="ts">` components. Component auto-imports are off (`components: { dirs: [] }`, enforced by ESLint `vue/no-undef-components`). Import local components directly from `~/components/...` and import Nuxt UI or Nuxt built-in components from `#components`. Use `defineAsyncComponent()` for heavy below-the-fold components.
- `server/` holds Nitro edge handlers (`#server` alias):
  - Accumulate structured request data with `useLogger(event)` from `evlog`.
  - Validate request bodies and query strings with `readZodBody` and `getZodQuery` from `server/utils/validation.ts`.
  - Read Cloudflare bindings (KV, D1, R2) from `event.context.cloudflare?.env`.
- `shared/` holds pure TypeScript shared by both `app/` and `server/` (`#shared` alias). Do not import Vue or Nitro code here.

## State and data fetching

Pick one tool by scope:

| Need | Tool | Reason |
| --- | --- | --- |
| Small ephemeral SSR value | `useState` | Request-isolated with zero store boilerplate |
| Simple page-only one-off fetch | `useFetch` / `useApiFetch()` | Minimal page-scoped request with no shared cache |
| Shared client or UI state | Pinia Setup Store (`app/stores/`) | Typed actions and cookie persistence (`pinia-plugin-persistedstate`) for SSR safety |
| Shared async data, parallel queries, or mutations | Pinia Colada (`app/queries/`, configured in `colada.options.ts`) | Automatic SSR via `onServerPrefetch`, deduplication, stale-while-revalidate, garbage collection, and optimistic `useMutation` |

## UI, icons, and fonts

- Read `DESIGN.md` and `PRODUCT.md` before changing layout, colors, or type scale. Run `$impeccable init` and `$impeccable shape` when turning this template into a real product.
- Use Nuxt UI semantic tokens (`bg-default`, `bg-elevated`, `text-highlighted`, `text-muted`, `border-default`) instead of raw Tailwind palette grays so Light and Dark modes stay consistent.
- Default icons map to local Coolicons (`i-ci-*`) in `app/app.config.ts` with `fallbackToApi: false`.
- Declare Google Fonts in `nuxt.config.ts` (`fonts.families`) so `@nuxt/fonts` downloads and self-hosts `.woff2` files at build time with metric-adjusted fallbacks.

## Performance and agent discoverability

- Keep immutable `/_nuxt/*` caching in `public/_headers` rather than `routeRules` so Cloudflare serves static bundles directly without routing `/_nuxt/*` through `assets.run_worker_first`.
- `site.env` reads `NUXT_SITE_ENV || NUXT_PUBLIC_APP_ENV || NODE_ENV`. Set `NUXT_PUBLIC_APP_ENV=preview` on Cloudflare Preview deployments so `@nuxtjs/robots` outputs `noindex` and blocks search engines from indexing preview URLs.
- `aiReady.contentNegotiation` defaults to `false` so prerendered HTML pages, `/llms.txt`, `/llms-full.txt`, and `.md` twins serve as unlimited Cloudflare Static Assets without consuming Worker invocations. Set it to `true` in `nuxt.config.ts` if you want `/` to answer `Accept: text/markdown` directly in the Worker.
- For visitor analytics (page views, routes, countries, devices, and real-user Core Web Vitals) on both static and SSR routes, set `NUXT_PUBLIC_CF_ANALYTICS_TOKEN` to enable Cloudflare Web Analytics via `@nuxt/scripts`, or turn on automatic beacon injection in Cloudflare Dashboard for proxied custom domains.
- Place public agent skills under `public/skills/<name>/SKILL.md` to expose them at `/.well-known/agent-skills/`.
- Before shipping major UI changes, preview a production build (`pnpm cf:preview`) and audit Core Web Vitals, network requests, and accessibility with `.agents/skills/web-perf/SKILL.md`.
