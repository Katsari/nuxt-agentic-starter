# Contributing

## Prerequisites

- Node.js 26+ (see `.nvmrc`)
- `pnpm` 10+ (`pnpm --version`)

## Local setup

```bash
pnpm install
pnpm dev
```

## Before opening a pull request

Run the full check suite locally:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

When changing UI, fonts, icons, or routes, also check a local Cloudflare Workers build:

```bash
pnpm cf:preview
```

## Guidelines

- Follow the boundaries and conventions in [AGENTS.md](./AGENTS.md), [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md), and [DESIGN.md](./DESIGN.md).
- Keep dependencies tree-shakeable and avoid adding heavy runtime packages unless most projects need them.
- Keep fonts (`@nuxt/fonts`) and icons (`@iconify-json/ci`) bundled locally with zero external CDN requests.
- Use [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `chore:`).
- Complete the checklist in `.github/PULL_REQUEST_TEMPLATE.md`.
