<p align="center">
  <img width="72" src="./public/logo.svg" alt="Nuxt Agentic Starter logo" />
</p>

<p align="center">
  <a href="https://github.com/Katsari/nuxt-agentic-starter/actions/workflows/ci.yml">
    <img src="https://github.com/Katsari/nuxt-agentic-starter/actions/workflows/ci.yml/badge.svg" alt="CI status" />
  </a>
  <a href="https://github.com/Katsari/nuxt-agentic-starter/releases">
    <img src="https://img.shields.io/github/v/release/Katsari/nuxt-agentic-starter?color=16754e" alt="Latest release" />
  </a>
  <img src="https://img.shields.io/badge/Nuxt-4-00DC82.svg" alt="Nuxt 4" />
  <img src="https://img.shields.io/badge/Node.js-26_LTS-339933.svg" alt="Node.js 26 LTS" />
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-10b968.svg" alt="MIT License" />
  </a>
</p>

# Nuxt Agentic Starter

> Opinionated Nuxt 4 template for Cloudflare Workers, built for fast page loads, strict linting, and AI coding agents.

Skip wiring the same Nuxt foundation on every project. This template ships with local Google Fonts and Coolicons, explicit component imports, Pinia with Colada, structured JSON logs with `evlog`, full SEO with `llms.txt`, and an interactive setup wizard that trims or extends the stack in under a minute.

<!-- starter-preview:start -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/screenshots/preview-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/screenshots/preview-light.png" />
  <img alt="Nuxt Agentic Starter preview in Light and Dark mode" src="./docs/screenshots/preview-light.png" width="100%" />
</picture>
<!-- starter-preview:end -->

> [!TIP]
> Run `pnpm setup` right after cloning to rename the project and Worker, choose Cloudflare Dashboard or GitHub Actions deploy, toggle `git-cliff` GitHub Releases, and install or remove optional packs.

## Features

- ⚡ **Cloudflare Workers hybrid ready:** Prerendered static routes (`/` and `.md` twins) serve as unlimited Static Assets while `/api/**` runs on Cloudflare Workers via Nitro.
- 🎨 **Nuxt UI v4 + Light/Dark tokens:** Semantic Tailwind CSS v4 tokens, locally bundled Coolicons (`@iconify-json/ci`), self-hosted preloaded Google Fonts (`Schibsted Grotesk` + `IBM Plex Mono`), and automated favicon generation (`pnpm icons:generate`).
- 🧭 **Explicit component imports:** `components: { dirs: [] }` with ESLint `vue/no-undef-components` keeps every template dependency visible for humans and agents.
- 🗄️ **Pinia + Pinia Colada + Zod:** SSR-safe cookie-persisted Setup Stores, deduplicated async queries with DevTools, and shared client/server validation.
- 🤖 **Agent discovery + SEO (`@nuxtjs/seo` v6):** `/llms.txt`, `/llms-full.txt`, `.md` page twins, `Content-Signal` in `robots.txt`, `/.well-known/agent-skills/`, zero-runtime Sitemap, and Takumi OG images.
- 📊 **Structured logging + analytics:** `evlog` wide-event JSON logs on `/api/**` (with PII redaction and `client: false`), Workers Observability traces, and optional cookieless Cloudflare Web Analytics via `@nuxt/scripts`.
- 🛡️ **Security + preview protection:** `nuxt-security` tuned for Cloudflare Workers, plus automatic `noindex` on preview deployments (`NUXT_PUBLIC_APP_ENV=preview`).
- ✅ **Testing + CI/CD gates:** Vitest unit and Nuxt runtime tests (`mountSuspended`, `registerEndpoint`), Playwright + Axe WCAG 2.2 AA browser E2E reference tests, GitHub Actions CI (semantic PR titles, ESLint + Vue a11y, typecheck, bundle summary, zero-CDN check), grouped Dependabot PRs, optional `git-cliff` Releases, and dynamic latest skills (`pnpm skills:sync` + `@tanstack/intent`).

## Quick start

Click **Use this template** on GitHub, clone your repository, and run:

```bash
nvm use
pnpm install
pnpm setup
pnpm dev
```

After `pnpm setup`, finish these four steps before building feature pages:

1. **Set your product and design tokens:** run `$impeccable init` and `$impeccable shape` to customize `PRODUCT.md`, `DESIGN.md`, and `app/assets/css/main.css`.
2. **Generate your brand favicons:** update `public/logo.svg` and `app/components/AppLogo.vue`, copy `public/logo.svg` to `public/favicon.svg`, and run `pnpm icons:generate`.
3. **Replace starter screens:** edit `app/pages/index.vue` and `app/components/OgImage/Default.takumi.vue`, and copy `.env.example` to `.env` for local overrides.
4. **Verify before deploying:** run `pnpm lint && pnpm typecheck && pnpm test && pnpm cf:preview`.

> [!IMPORTANT]
> Set `NUXT_APP_SECRET` (`openssl rand -base64 32`) in production so dynamic OG image URLs sign cleanly, and set `NUXT_PUBLIC_APP_ENV=preview` on Cloudflare Preview builds so search engines do not index preview URLs.

---

<details>
<summary><strong>Scripts reference</strong></summary>

| Command | Purpose |
| --- | --- |
| `pnpm setup` | Run the interactive project and package wizard (supports `--dry-run`) |
| `pnpm skills:sync` | Install or update the latest project agent skills into `.agents/skills/` |
| `pnpm icons:generate` | Generate `favicon.ico`, `apple-touch-icon.png`, and PNG icons from `public/logo.svg` |
| `pnpm changelog` | Update `CHANGELOG.md` from Conventional Commits using `git-cliff` and `cliff.toml` |
| `pnpm dev` | Start the local Nuxt dev server with `@nuxt/devtools` and `@nuxt/hints` |
| `pnpm lint` / `pnpm lint:fix` | Run ESLint with Vue accessibility and TypeScript rules |
| `pnpm typecheck` | Run Nuxt and `vue-tsc` type checking |
| `pnpm test` / `pnpm test:watch` | Run Vitest unit (Node) and `@nuxt/test-utils` suites |
| `pnpm test:e2e` / `pnpm test:e2e:workers` | Run Playwright desktop/mobile E2E and Axe WCAG tests (dev or `workerd` build) |
| `pnpm build` | Build the production Cloudflare Workers bundle |
| `pnpm cf:preview` | Build and run locally on `workerd` via Wrangler |
| `pnpm cf:typegen` | Generate Cloudflare Workers binding types |
| `pnpm deploy` | Build and deploy to Cloudflare Workers |

</details>

<details>
<summary><strong>Use what is already installed (stay DRY)</strong></summary>

| Task | Use this | Location / example |
| --- | --- | --- |
| Page titles, meta, canonicals, and OG images | `useAppSeo()` | `app/composables/useAppSeo.ts` |
| Server queries, caching, and mutations | Pinia Colada (`useQuery`, `defineQueryOptions`) or `useApiFetch()` | `app/queries/health.ts`, `app/composables/useApiFetch.ts` |
| Shared client and UI state | Pinia Setup Store with cookie persistence (or `useState()` for tiny values) | `app/stores/useAppStore.ts` |
| Form and API validation | `zod` with Nuxt UI `<UForm>`, `readZodBody()`, and `getZodQuery()` | `server/utils/validation.ts` |
| Structured server logging | `useLogger(event)` from `evlog` (pretty in dev, single-line JSON in prod or with `EVLOG_JSON=1`) | `server/api/health.get.ts` |
| Browser and DOM composables | Auto-imported `@vueuse/nuxt` (`useClipboard`, `useResizeObserver`, etc.) | `app/components/ui/SlidingTabs.vue`, `app/pages/index.vue` |
| Data and date helpers | `es-toolkit` and `date-fns` | `shared/utils/format.ts` |
| UI primitives and theming | `@nuxt/ui` v4 semantic tokens, `<UHeader>`, `<UColorModeButton>`, `<UMain>`, `<UFooter>`, plus `SlidingTabs`, `NumberTicker`, `CodePreview`, and `Keycap` (imported explicitly) | `app/app.config.ts`, `app/components/ui/` |
| Icons, fonts, and motion | Local Coolicons (`i-ci-*`), `@nuxt/fonts` in `nuxt.config.ts`, `v-auto-animate`, or `motion-v` | `nuxt.config.ts`, `app/plugins/auto-animate.ts` |
| Brand icons and favicons | `public/logo.svg` + `pnpm icons:generate` (`nuxt-seo-utils` + `sharp`) | `public/logo.svg`, `app/components/AppLogo.vue` |

</details>

<details>
<summary><strong>Automatic deployment on Cloudflare Workers</strong></summary>

Choose one deployment method below. Running both deploys twice on every push to `main`. `pnpm setup` configures your choice and deletes `.github/workflows/deploy.yml` when you pick Cloudflare Dashboard.

### Option A: Cloudflare Dashboard (Workers Builds)

Best when you want zero secrets to manage and automatic Preview URLs on every pull request.

1. Open **Cloudflare Dashboard -> Workers & Pages -> Create -> Import a repository**.
2. Select your repository and set:
   - **Build command:** `pnpm build`
   - **Deploy command:** `pnpm exec wrangler deploy`
   - **Build environment variables:** `NODE_VERSION=26`, `NUXT_APP_SECRET` (`openssl rand -base64 32`), `NUXT_PUBLIC_APP_ENV=production` on production (`preview` on Preview builds for automatic `noindex`), and optionally `NUXT_PUBLIC_SITE_URL=https://your-domain.com`
3. Delete `.github/workflows/deploy.yml` (or pick Dashboard in `pnpm setup`) and keep `.github/workflows/ci.yml` for pull request checks.

### Option B: GitHub Actions (`.github/workflows/deploy.yml`)

Best when you want deployments gated on CI checks, D1 migrations, or custom release steps.

Add these in **GitHub Settings -> Secrets and variables -> Actions**:
- **Secrets:** `CLOUDFLARE_API_TOKEN` (*Workers Scripts: Edit*), `CLOUDFLARE_ACCOUNT_ID`, and `NUXT_APP_SECRET`
- **Variables (optional):** `NUXT_PUBLIC_SITE_URL`, `NUXT_PUBLIC_CF_ANALYTICS_TOKEN` (skip if using automatic Web Analytics injection on a proxied custom domain)

</details>

<details>
<summary><strong>Agent discovery, skills, and optional add-on packs</strong></summary>

### Agent discovery and skills

- **Built-in discovery (`nuxt-ai-ready`):** `/llms.txt`, `/llms-full.txt`, prerendered `.md` twins (set `aiReady.contentNegotiation: true` if you want `Accept: text/markdown` negotiation in the Worker), `Content-Signal` in `/robots.txt`, and `/.well-known/agent-skills/` from `public/skills/<name>/SKILL.md`.
- **Latest upstream skills (`pnpm skills:sync`):** `pnpm setup` (or `pnpm skills:sync` anytime later) installs the latest `nuxt`, `nuxt-ui`, `pinia`, `vue-best-practices`, `vue-testing-best-practices`, `frameworks-on-cloudflare`, `web-perf`, and `clear-writing-kit` skills into `.agents/skills/`, plus matching skills (`comark`, `nuxt-content`, `nuxt-i18n`, `ui-sdk`, `uispace`) when those packs are installed.
- **Package-matched skills:** run `pnpm exec intent list` and `pnpm exec intent load <pkg>#<skill>` via `@tanstack/intent`, or discover community skills with `npx skilld`.

### Optional add-on packs (available in `pnpm setup`)

- **AI chat + streaming Markdown:** `pnpm add ai @ai-sdk/vue @comark/nuxt shiki`
- **MCP server (`/mcp`) + WebMCP:** `pnpm add @nuxtjs/mcp-toolkit`
- **Data visualization + interactive controls:** `pnpm add d3-scale d3-hierarchy d3-shape tweakpane lenis`
- **Nuxt Content v3 / i18n / Auth:** `pnpm add @nuxt/content`, `pnpm add @nuxtjs/i18n`, or `pnpm add nuxt-auth-utils`
- **UI SDK + uispace (beta, alongside Nuxt UI):** `pnpm add @ui-sdk/core @ui-sdk/vue @uispace/core @uispace/theme animejs`. `pnpm setup` writes `components.json` with the `@uispace` Vue registry, declares the Tailwind v4 cascade layers in `app/assets/css/main.css`, adds `app/assets/css/uispace.css` to keep Nuxt UI and `uispace` tokens and Light/Dark mode aligned, and syncs the `ui-sdk` and `uispace` agent skills. Add components with `pnpm dlx shadcn-vue@latest add @uispace/<name>` (optional remote MCP: `https://uispace.dev/mcp`).

</details>

## License

[MIT](./LICENSE)
