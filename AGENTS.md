<!-- intent-skills:start -->
## Skill loading

Use the repository's installed Intent. If it is unavailable, report the missing dependency instead of downloading a replacement.
Before editing files for a substantial task:
- Run `pnpm exec intent list` from the workspace root to see available local package skills.
- If a listed skill matches the task, run `pnpm exec intent load <package>#<skill>` before changing files.
- Follow the loaded `SKILL.md` guidance while making the change.
<!-- intent-skills:end -->

# Nuxt Agentic Starter

Opinionated Nuxt 4 template targeting Cloudflare Workers (`node >= 26`, `pnpm >= 10`).

## Starting a new app from this template

1. Run `pnpm install` and `pnpm setup` to rename the repo, set the Worker name and URL, pick Cloudflare Dashboard or GitHub Actions deploy, install the latest agent skills into `.agents/skills/`, and configure optional packs.
2. Run `$impeccable init` and `$impeccable shape` to replace starter `PRODUCT.md` and `DESIGN.md` with the real product and visual system.
3. Update `public/logo.svg` and `app/components/AppLogo.vue` to match `DESIGN.md`, copy `public/logo.svg` to `public/favicon.svg`, and run `pnpm icons:generate`.
4. Replace `app/pages/index.vue` and `app/components/OgImage/Default.takumi.vue` with your app's real pages and social card.
5. Set `NUXT_APP_SECRET` (`openssl rand -base64 32`) in production so dynamic OG image URLs sign cleanly.

## Commands

```bash
pnpm setup          # Rename project, pick deploy/release options, sync latest skills
pnpm skills:sync    # Install or update latest agent skills into .agents/skills/
pnpm icons:generate # Build favicon.ico, apple-touch-icon, and PNGs from public/logo.svg
pnpm changelog      # Regenerate CHANGELOG.md from Conventional Commits via git-cliff
pnpm dev            # Local dev server with @nuxt/hints (EVLOG_JSON=1 for JSON logs)
pnpm lint           # ESLint with Vue a11y and TypeScript rules
pnpm typecheck      # Nuxt and vue-tsc type check
pnpm test           # Vitest unit (Node) and Nuxt runtime suites
pnpm test:e2e       # Playwright desktop/mobile E2E and WCAG Axe audits
pnpm build          # Production Cloudflare Workers build
pnpm cf:preview     # Build and run locally on workerd via Wrangler
```

Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build` after non-trivial changes.

## Use what is installed (stay DRY)

| Need | Use this instead of hand-rolling |
| --- | --- |
| Page meta and OG cards | `useAppSeo()` (`app/composables/useAppSeo.ts`) |
| Server data and caching | Pinia Colada (`app/queries/`) or `useApiFetch()` |
| Shared client state | Pinia Setup Store (`app/stores/`, cookie-persisted for SSR) or `useState()` |
| API input and form validation | `readZodBody()` / `getZodQuery()` (`server/utils/validation.ts`) and `zod` |
| Server logging | `useLogger(event)` from `evlog` (scoped to `/api/**`) |
| Browser and DOM helpers | Auto-imported `@vueuse/nuxt` composables (`useClipboard`, `useResizeObserver`, etc.) |
| Data and date helpers | `es-toolkit` and `date-fns` (`shared/utils/format.ts`) |
| Icons, fonts, and motion | Coolicons (`i-ci-*`), `@nuxt/fonts` in `nuxt.config.ts`, `v-auto-animate`, or `motion-v` |
| Unit, component, and E2E tests | Vitest `tests/unit/` (Node), `tests/nuxt/` (`mountSuspended` + `registerEndpoint`), and Playwright + Axe `tests/e2e/` |

## Read on demand

- **Directory boundaries, state rules, and `nuxt-ai-ready`:** [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)
- **Visual tokens, typography, and layout rules:** [DESIGN.md](./DESIGN.md) and [PRODUCT.md](./PRODUCT.md)
- **Deployment and optional add-on packs:** [README.md](./README.md)
- **Project agent skills (`.agents/skills/`):** run `pnpm skills:sync` (or `pnpm setup`) to install the latest `nuxt`, `nuxt-ui`, `pinia`, `vue-best-practices`, `vue-testing-best-practices`, `frameworks-on-cloudflare`, `web-perf`, and `clear-writing-kit` skills.

## Core invariants

- Component auto-imports are off (`components: { dirs: [] }`, enforced by ESLint `vue/no-undef-components`). Import local components from `~/components/...` and Nuxt UI or Nuxt built-ins from `#components`.
- Keep Google Fonts (`@nuxt/fonts`) and Coolicons (`@iconify-json/ci`, `fallbackToApi: false`) bundled locally. Never add runtime requests to `fonts.googleapis.com` or `api.iconify.design`.
- Keep `/api/**` excluded from prerendering so API routes run on Cloudflare Workers.
- Follow `.agents/skills/clear-writing-kit/SKILL.md` for all prose, docs, UI copy, and code comments.
- Use Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`) without AI attribution, and follow `.github/ISSUE_TEMPLATE/` and `.github/PULL_REQUEST_TEMPLATE.md` when opening issues or pull requests.
