# Nuxt Agentic Starter

[![CI](https://github.com/Katsari/nuxt-agentic-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/Katsari/nuxt-agentic-starter/actions/workflows/ci.yml)
![License: MIT](https://img.shields.io/badge/License-MIT-10b968.svg)
![Node.js 26 LTS](https://img.shields.io/badge/Node.js-26_LTS-339933.svg)
![Nuxt 4](https://img.shields.io/badge/Nuxt-4-00DC82.svg)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020.svg)

An opinionated Nuxt 4 template for Cloudflare Workers built for fast page loads, strict linting, and AI coding agents. It ships with Nuxt UI v4, self-hosted preloaded Google Fonts, local Coolicons, an automated logo and favicon pipeline, Pinia with Colada, structured JSON logging with `evlog`, full SEO with `llms.txt`, and an interactive setup wizard.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/screenshots/preview-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/screenshots/preview-light.png" />
  <img alt="Nuxt Agentic Starter preview in Light and Dark mode" src="./docs/screenshots/preview-light.png" width="100%" />
</picture>

## Why

Every new Nuxt project on Cloudflare Workers needs the same foundation before feature work starts: Nitro edge presets, local font and icon bundling, security headers that do not break SSR or local mobile testing, structured server logs, SEO with Markdown discovery for agents, accessibility linting, and CI/CD. This template wires those pieces once with tree-shakeable defaults (0 KB shipped for unused utilities) and lets `pnpm setup` customize or trim the stack in under a minute.

## Starting a new app (next steps)

Follow this order after clicking **Use this template** on GitHub (or cloning the repo):

1. **Activate Node 26+ and install dependencies:**
   ```bash
   nvm use
   pnpm install
   ```
2. **Run the interactive setup wizard:**
   ```bash
   pnpm setup
   ```
   `scripts/setup.mjs` renames the project, Worker, site URL, description, and MIT author. It also lets you pick Cloudflare Dashboard or GitHub Actions deployment, install optional packs (AI Streaming, MCP Server, Data Viz, Nuxt Content, i18n), or remove base utilities you do not plan to use.
3. **Define your product and design system:**
   Run `$impeccable init` and `$impeccable shape` so `PRODUCT.md`, `DESIGN.md`, and `app/assets/css/main.css` reflect your actual product instead of the starter tokens.
4. **Create your logo and generate all favicons:**
   Replace `public/logo.svg` (and `app/components/AppLogo.vue`) using your brand colors from `DESIGN.md`, copy `public/logo.svg` to `public/favicon.svg`, and run:
   ```bash
   pnpm icons:generate
   ```
   `nuxt-seo-utils` generates `favicon.ico`, `apple-touch-icon.png`, and `icon-{16,32,192,512}.png` in `public/` and injects every `<link>` tag automatically. You can also place `favicon-light.svg` and `favicon-dark.svg` in `public/` for automatic `prefers-color-scheme` favicons.
5. **Replace starter screens and social cards:**
   Update `app/pages/index.vue` and `app/components/OgImage/Default.takumi.vue`, copy `.env.example` to `.env` for local overrides, and run `pnpm dev`.
6. **Configure production deployment:**
   Generate `NUXT_APP_SECRET` (`openssl rand -base64 32`) for signed dynamic OG image URLs and finish Option A or Option B in **Automatic deployment on Cloudflare Workers** below.

## Use what is already installed (stay DRY)

Avoid hand-rolling utilities or state layers that this template already configures:

| Task | Use this | Location / example |
| --- | --- | --- |
| Page titles, meta, canonicals, and OG images | `useAppSeo()` | `app/composables/useAppSeo.ts` |
| Server queries, caching, and mutations | Pinia Colada (`useQuery`, `defineQueryOptions`) or `useApiFetch()` | `app/queries/health.ts`, `app/composables/useApiFetch.ts` |
| Shared client and UI state | Pinia Setup Store with cookie persistence (or `useState()` for tiny values) | `app/stores/useAppStore.ts` |
| Form and API validation | `zod` with Nuxt UI `<UForm>`, `readZodBody()`, and `getZodQuery()` | `server/utils/validation.ts` |
| Structured server logging | `useLogger(event)` from `evlog` (pretty in dev, single-line JSON in prod or with `EVLOG_JSON=1`) | `server/api/health.get.ts` |
| Browser and DOM composables | Auto-imported `@vueuse/nuxt` (`useClipboard`, `useResizeObserver`, etc.) | `app/components/ui/SlidingTabs.vue`, `app/pages/index.vue` |
| Data and date helpers | `es-toolkit` and `date-fns` | `shared/utils/format.ts` |
| UI primitives and theming | `@nuxt/ui` v4 semantic tokens, `<UHeader>`, `<UColorModeButton>`, `<UMain>`, `<UFooter>`, and `SlidingTabs` (imported explicitly) | `app/app.config.ts`, `app/components/layout/` |
| Icons, fonts, and motion | Local Coolicons (`i-ci-*`), `@nuxt/fonts` in `nuxt.config.ts`, `v-auto-animate`, or `motion-v` | `nuxt.config.ts`, `app/plugins/auto-animate.ts` |
| Brand icons and favicons | `public/logo.svg` + `pnpm icons:generate` (`nuxt-seo-utils` + `sharp`) | `public/logo.svg`, `app/components/AppLogo.vue` |

## What is inside

- **Core:** Nuxt 4.7+ (`app/`, `server/`, `shared/`), Vue 3 (`<script setup lang="ts">`, `propsDestructure`), explicit component imports (`components: { dirs: [] }` + `vue/no-undef-components`), TypeScript, Node 26 LTS, and `pnpm`
- **UI, fonts, and icons:** `@nuxt/ui` v4 with built-in Light/Dark mode, Tailwind CSS v4 semantic tokens, locally bundled Coolicons (`@iconify-json/ci`, zero runtime icon API calls), self-hosted preloaded Google Fonts (`Schibsted Grotesk` and `IBM Plex Mono` via `@nuxt/fonts`), and `nuxt-seo-utils` icon generation
- **Agent discovery and SEO:** `@nuxtjs/seo` v6 with `nuxt-ai-ready` (`/llms.txt`, `/llms-full.txt`, `.md` page twins, optional `Accept: text/markdown` negotiation, `Content-Signal` in `robots.txt`, `/.well-known/agent-skills/`), Sitemap (`zeroRuntime`), Schema.org, and Takumi OG images (`@takumi-rs/core` for build prerendering, `@takumi-rs/wasm` for Workers runtime)
- **State, queries, and validation:** `@pinia/nuxt`, `pinia-plugin-persistedstate` (SSR-safe cookies), `@pinia/colada-nuxt` (with root `colada.options.ts` and `@pinia/colada-devtools` in Nuxt DevTools 4), and `zod`
- **Logging and observability:** `evlog` wide-event logging scoped to `/api/**` (single-line JSON in production or with `EVLOG_JSON=1`, PII redaction, `client: false`), Workers Observability traces enabled in `wrangler.jsonc`, and optional cookieless Cloudflare Web Analytics via `@nuxt/scripts` (`NUXT_PUBLIC_CF_ANALYTICS_TOKEN`)
- **Security and performance:** `nuxt-security` tuned for Cloudflare Workers (with LAN-friendly HTTP defaults in dev), `@nuxt/image` (`avif` and `webp`), `@nuxt/scripts`, `@nuxt/devtools`, `@nuxt/hints` (development only), interaction-based link prefetching, immutable `/_nuxt/**` caching, and Brotli/Gzip compression
- **Motion and utilities:** `motion-v`, `@formkit/auto-animate`, `@vueuse/nuxt`, `es-toolkit`, and `date-fns`. Unused functions tree-shake to 0 KB
- **Agent workflow:** concise `AGENTS.md` with on-demand `docs/ARCHITECTURE.md`, `PRODUCT.md`, `DESIGN.md` with `.impeccable/` sidecar, bundled `.agents/skills/` (`nuxt`, `nuxt-ui`, `web-perf`, `frameworks-on-cloudflare`, `clear-writing-kit`), and `@tanstack/intent`
- **CI/CD and quality gates:** GitHub Actions CI (`node --check`, Conventional Commit PR title check, ESLint with `eslint-plugin-vuejs-accessibility`, strict Vue/TS rules, `typecheck`, Vitest, `pnpm audit`, build, zero-CDN perf check, and PR bundle summary), Cloudflare Workers deployment, optional `git-cliff` GitHub Releases (`.github/workflows/release.yml` + `cliff.toml`), grouped Dependabot updates, YAML Issue Forms, lean PR template, `CONTRIBUTING.md`, `SECURITY.md`, and MIT License

## Scripts

| Command | Purpose |
| --- | --- |
| `pnpm setup` | Run the interactive project and package wizard (supports `--dry-run`) |
| `pnpm icons:generate` | Generate `favicon.ico`, `apple-touch-icon.png`, and PNG icons from `public/logo.svg` |
| `pnpm changelog` | Update `CHANGELOG.md` from Conventional Commits using `git-cliff` and `cliff.toml` |
| `pnpm dev` | Start the local Nuxt dev server with `@nuxt/devtools` and `@nuxt/hints` |
| `pnpm lint` / `pnpm lint:fix` | Run ESLint with Vue accessibility and TypeScript rules |
| `pnpm typecheck` | Run Nuxt and `vue-tsc` type checking |
| `pnpm test` / `pnpm test:watch` | Run Vitest unit and `@nuxt/test-utils` suites |
| `pnpm build` | Build the production Cloudflare Workers bundle |
| `pnpm cf:preview` | Build and run locally on `workerd` via Wrangler |
| `pnpm cf:typegen` | Generate Cloudflare Workers binding types |
| `pnpm deploy` | Build and deploy to Cloudflare Workers |

## Automatic deployment on Cloudflare Workers

Choose one deployment method below. Running both at once deploys twice on every push to `main`. `pnpm setup` configures your choice and deletes `.github/workflows/deploy.yml` when you pick Cloudflare Dashboard.

### Option A: Cloudflare Dashboard (Workers Builds)

Best when you want zero secrets to manage and automatic Preview URLs on every pull request.

1. Open **Cloudflare Dashboard → Workers & Pages → Create → Import a repository**.
2. Select your repository and set:
   - **Build command:** `pnpm build`
   - **Deploy command:** `pnpm exec wrangler deploy`
   - **Build environment variables:** `NODE_VERSION=26`, `NUXT_APP_SECRET` (`openssl rand -base64 32`), `NUXT_PUBLIC_APP_ENV=production` on production (`preview` on Preview builds so `@nuxtjs/robots` serves `noindex`), and optionally `NUXT_PUBLIC_SITE_URL=https://your-domain.com`
3. Delete `.github/workflows/deploy.yml` (or choose Dashboard in `pnpm setup`) and keep `.github/workflows/ci.yml` for pull request checks.

### Option B: GitHub Actions (`.github/workflows/deploy.yml`)

Best when you want deployments gated on CI checks, D1 migrations, or custom release steps.

Add these in **GitHub Settings → Secrets and variables → Actions**:
- **Secrets:**
  - `CLOUDFLARE_API_TOKEN`: API token with *Workers Scripts: Edit* permission
  - `CLOUDFLARE_ACCOUNT_ID`: your Cloudflare Account ID
  - `NUXT_APP_SECRET`: random 32-byte secret (`openssl rand -base64 32`) used by `nuxt-og-image` to sign dynamic OG image URLs
- **Variables (optional):**
  - `NUXT_PUBLIC_SITE_URL`: your production domain (for example `https://myapp.com`)
  - `NUXT_PUBLIC_CF_ANALYTICS_TOKEN`: Cloudflare Web Analytics token for visitor, country, device, route, and Core Web Vitals tracking (skip if using Cloudflare automatic injection on a proxied custom domain)

## Agent discovery and skills

### Built-in discovery (`nuxt-ai-ready`)

- `/llms.txt` and `/llms-full.txt` generated from prerendered pages
- A prerendered `.md` twin for every page (such as `/index.md`), served as a free static asset (`aiReady.contentNegotiation: false` by default; set `true` to negotiate `Accept: text/markdown` in the Worker)
- `Content-Signal: search=yes, ai-input=yes, ai-train=no` in `/robots.txt`
- Any `SKILL.md` placed in `public/skills/<name>/SKILL.md` is served at `/.well-known/agent-skills/`

### Package-matched skills

- **Package skills:** run `pnpm exec intent list` and `pnpm exec intent load <pkg>#<skill>` via `@tanstack/intent` to read skills shipped inside installed packages (`@nuxtjs/seo`, `@unhead/vue`, `vue-router`, and any compatible library you add later).
- **Registry discovery:** use `npx skilld` (the `skilld.dev` Agent Skills registry) or `npx skills add <owner/repo>` to install additional skills.

## Optional add-on recipes

Every pack below is available in `pnpm setup`, or you can install it directly:

- **AI chat and streaming Markdown (Nuxt UI v4, Vercel AI SDK, and Comark):**
  ```bash
  pnpm add ai @ai-sdk/vue @comark/nuxt shiki
  ```
- **MCP server (`/mcp`) and WebMCP (`useWebMcpTool`):**
  ```bash
  pnpm add @nuxtjs/mcp-toolkit
  # Add drizzle-orm and Cloudflare D1 if you also want automatic page-index search tools
  ```
- **Data visualization and interactive controls:**
  ```bash
  pnpm add d3-scale d3-hierarchy d3-shape tweakpane lenis
  pnpm add -D @types/d3-scale @types/d3-hierarchy @types/d3-shape
  ```
- **Headless primitives (alternative if replacing Nuxt UI):**
  ```bash
  pnpm add reka-ui
  # Or experimental multi-framework behaviors:
  pnpm add @ui-sdk/vue @ui-sdk/core
  ```
- **Authentication (`nuxt-auth-utils`):**
  ```bash
  pnpm add nuxt-auth-utils
  ```

## License

[MIT](./LICENSE)
