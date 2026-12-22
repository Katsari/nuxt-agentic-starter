#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { basename, resolve } from 'node:path'
import * as p from '@clack/prompts'
import pc from 'picocolors'
import { syncSkills } from './sync-skills.mjs'

const ROOT = resolve(import.meta.dirname, '..')
const IS_DRY_RUN = process.argv.includes('--dry-run')

const OPTIONAL_PACKS = [
  {
    value: 'ai-streaming',
    label: 'AI streaming',
    hint: 'ai, @ai-sdk/vue, @comark/nuxt, shiki (chat UI and streaming Markdown)',
    deps: ['ai', '@ai-sdk/vue', '@comark/nuxt', 'shiki'],
    devDeps: [],
    nuxtModules: ['@comark/nuxt'],
  },
  {
    value: 'mcp-server',
    label: 'MCP server toolkit',
    hint: '@nuxtjs/mcp-toolkit (expose /mcp tools for AI agents)',
    deps: ['@nuxtjs/mcp-toolkit'],
    devDeps: [],
    nuxtModules: ['@nuxtjs/mcp-toolkit'],
  },
  {
    value: 'data-viz',
    label: 'Data visualization and controls',
    hint: 'd3-scale, d3-hierarchy, d3-shape, tweakpane, lenis',
    deps: ['d3-scale', 'd3-hierarchy', 'd3-shape', 'tweakpane', 'lenis'],
    devDeps: ['@types/d3-scale', '@types/d3-hierarchy', '@types/d3-shape'],
    nuxtModules: [],
  },
  {
    value: 'nuxt-content',
    label: 'Nuxt Content v3',
    hint: '@nuxt/content (Markdown and MDC collections)',
    deps: ['@nuxt/content'],
    devDeps: [],
    nuxtModules: ['@nuxt/content'],
  },
  {
    value: 'nuxt-i18n',
    label: 'Internationalization (i18n)',
    hint: '@nuxtjs/i18n (multi-locale routing and translations)',
    deps: ['@nuxtjs/i18n'],
    devDeps: [],
    nuxtModules: ['@nuxtjs/i18n'],
  },
  {
    value: 'ui-sdk-uispace',
    label: 'UI SDK + uispace (beta)',
    hint: '@ui-sdk/core, @ui-sdk/vue, @uispace/core, @uispace/theme, animejs (headless behaviors + motion registry)',
    deps: ['@ui-sdk/core', '@ui-sdk/vue', '@uispace/core', '@uispace/theme', 'animejs'],
    devDeps: [],
    nuxtModules: [],
  },
]

const REMOVABLE_EXTRAS = [
  { value: 'playwright-e2e', label: '@playwright/test + @axe-core/playwright', hint: 'Browser E2E and WCAG accessibility tests (removes playwright.config.ts and tests/e2e/)' },
  { value: 'motion-v', label: 'motion-v', hint: 'Spring physics and layout transitions' },
  { value: '@formkit/auto-animate', label: '@formkit/auto-animate', hint: 'v-auto-animate directive (also removes starter plugin)' },
  { value: 'es-toolkit', label: 'es-toolkit', hint: 'Tree-shakeable utility helpers' },
  { value: 'date-fns', label: 'date-fns', hint: 'Date formatting (falls back to Intl in shared/utils/format.ts)' },
]

function toSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function toTitle(slug) {
  return slug
    .split('-')
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function replaceInFile(relPath, replacements) {
  const fullPath = resolve(ROOT, relPath)
  if (!existsSync(fullPath)) return
  let content = readFileSync(fullPath, 'utf8')
  let changed = false
  for (const [search, replace] of replacements) {
    if (content.includes(search)) {
      content = content.replaceAll(search, replace)
      changed = true
    }
  }
  if (changed && !IS_DRY_RUN) {
    writeFileSync(fullPath, content, 'utf8')
  }
}

function updatePackageJson(slug, description, includeReleases, removePlaywright) {
  const pkgPath = resolve(ROOT, 'package.json')
  if (!existsSync(pkgPath)) return
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
  pkg.name = slug
  pkg.description = description
  if (!includeReleases && pkg.scripts && 'changelog' in pkg.scripts) {
    delete pkg.scripts.changelog
  }
  if (removePlaywright && pkg.scripts) {
    delete pkg.scripts['test:e2e']
    delete pkg.scripts['test:e2e:workers']
  }
  if (!IS_DRY_RUN) {
    writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8')
  }
}

function stripStarterPreviewFromReadme() {
  const readmePath = resolve(ROOT, 'README.md')
  if (!existsSync(readmePath) || IS_DRY_RUN) return
  const content = readFileSync(readmePath, 'utf8')
  const updated = content.replace(/\n?<!-- starter-preview:start -->[\s\S]*?<!-- starter-preview:end -->\n?/, '\n')
  if (updated !== content) {
    writeFileSync(readmePath, updated, 'utf8')
  }
}

function createStarterChangelog(title) {
  const changelogPath = resolve(ROOT, 'CHANGELOG.md')
  if (existsSync(changelogPath) || IS_DRY_RUN) return
  const content = `# Changelog

All notable changes to ${title} are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and ${title} follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]
`
  writeFileSync(changelogPath, content, 'utf8')
}

function removeFileIfExists(relPath) {
  const fullPath = resolve(ROOT, relPath)
  if (existsSync(fullPath) && !IS_DRY_RUN) {
    rmSync(fullPath, { recursive: true, force: true })
  }
}

function updateSiteDescription(description) {
  const configPath = resolve(ROOT, 'nuxt.config.ts')
  if (!existsSync(configPath)) return
  const content = readFileSync(configPath, 'utf8')
  const escaped = description.replace(/\\/g, '\\\\').replace(/'/g, '\\\'')
  const updated = content.replace(
    /(site:\s*\{[\s\S]*?description:\s*)'[^']*'/,
    `$1'${escaped}'`,
  )
  if (updated !== content && !IS_DRY_RUN) {
    writeFileSync(configPath, updated, 'utf8')
  }
}

function addNuxtModules(modulesToAdd) {
  if (modulesToAdd.length === 0) return
  const configPath = resolve(ROOT, 'nuxt.config.ts')
  let content = readFileSync(configPath, 'utf8')
  for (const mod of modulesToAdd) {
    if (content.includes(`'${mod}'`)) continue
    content = content.replace(
      '  modules: [\n',
      `  modules: [\n    '${mod}',\n`,
    )
  }
  if (!IS_DRY_RUN) {
    writeFileSync(configPath, content, 'utf8')
  }
}

function setupUiSpacePack() {
  if (IS_DRY_RUN) return

  const componentsConfigPath = resolve(ROOT, 'components.json')
  if (existsSync(componentsConfigPath)) {
    const existing = JSON.parse(readFileSync(componentsConfigPath, 'utf8'))
    existing.registries = {
      ...existing.registries,
      '@uispace': 'https://uispace.dev/r/shadcn-vue/{name}.json',
    }
    writeFileSync(componentsConfigPath, `${JSON.stringify(existing, null, 2)}\n`, 'utf8')
  }
  else {
    const componentsConfig = {
      $schema: 'https://shadcn-vue.com/schema.json',
      style: 'new-york',
      typescript: true,
      tailwind: {
        config: '',
        css: 'app/assets/css/main.css',
        baseColor: 'neutral',
        cssVariables: true,
      },
      aliases: {
        components: '~/components',
        utils: '~/utils',
        ui: '~/components/ui',
        lib: '~/utils',
        composables: '~/composables',
      },
      registries: {
        '@uispace': 'https://uispace.dev/r/shadcn-vue/{name}.json',
      },
    }
    writeFileSync(componentsConfigPath, `${JSON.stringify(componentsConfig, null, 2)}\n`, 'utf8')
  }

  // Keep @uispace/theme overrides in a dedicated unlayered file so removing uispace stays clean.
  const bridgeCssPath = resolve(ROOT, 'app/assets/css/uispace.css')
  if (!existsSync(bridgeCssPath)) {
    const bridgeCss = `/* Bridge app design tokens and Nuxt Color Mode (.light / .dark) into @uispace/theme.
   Unlayered rules beat @layer uispace without !important, keeping Nuxt UI and uispace aligned.
   Remove this import and @import "@uispace/theme" in main.css to style [data-slot] manually. */
:root,
.light {
  color-scheme: light;
  --ui-primary: var(--accent-solid);
  --ui-primary-foreground: #ffffff;
  --ui-background: var(--surface-bg);
  --ui-foreground: var(--ink-primary);
  --ui-muted: var(--surface-subtle);
  --ui-muted-foreground: var(--ink-muted);
  --ui-border: var(--surface-rule);
  --ui-radius: 0.625rem;
  --ui-font-sans: var(--font-sans);
}

.dark {
  color-scheme: dark;
  --ui-primary: var(--accent-solid);
  --ui-primary-foreground: var(--surface-bg);
  --ui-background: var(--surface-bg);
  --ui-foreground: var(--ink-primary);
  --ui-muted: var(--surface-subtle);
  --ui-muted-foreground: var(--ink-muted);
  --ui-border: var(--surface-rule);
}
`
    writeFileSync(bridgeCssPath, bridgeCss, 'utf8')
  }

  const mainCssPath = resolve(ROOT, 'app/assets/css/main.css')
  if (existsSync(mainCssPath)) {
    let css = readFileSync(mainCssPath, 'utf8')
    const layerDecl = '@layer theme, base, uispace-helpers, ui-sdk, uispace, components, utilities;'
    if (!css.includes('uispace-helpers')) {
      css = `${layerDecl}\n${css}`
    }
    if (!css.includes('@import "@uispace/theme";')) {
      css = css.replace(
        '@import "@nuxt/ui";\n',
        '@import "@nuxt/ui";\n@import "@uispace/theme";\n@import "./uispace.css";\n',
      )
    }
    writeFileSync(mainCssPath, css, 'utf8')
  }
}

function cleanupRemovedAutoAnimate() {
  const pluginPath = resolve(ROOT, 'app/plugins/auto-animate.ts')
  if (existsSync(pluginPath) && !IS_DRY_RUN) {
    rmSync(pluginPath)
  }
  replaceInFile('app/pages/index.vue', [
    ['          v-auto-animate\n', ''],
  ])
}

function cleanupRemovedDateFns() {
  const formatPath = resolve(ROOT, 'shared/utils/format.ts')
  if (!existsSync(formatPath) || IS_DRY_RUN) return

  const fallbackFormat = `/**
 * Format an ISO date string or Date using built-in Intl helpers.
 */
export function formatDisplayDate(input: Date | string, pattern = 'dd MMM yyyy'): string {
  const date = typeof input === 'string' ? new Date(input) : input
  if (Number.isNaN(date.getTime())) {
    return ''
  }
  if (pattern === 'yyyy-MM-dd') {
    return date.toISOString().slice(0, 10)
  }
  if (pattern === 'HH:mm:ss') {
    return date.toISOString().slice(11, 19)
  }
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

/**
 * Format an ISO timestamp or Date as a short relative duration.
 */
export function formatRelativeTime(input: Date | string): string {
  const date = typeof input === 'string' ? new Date(input) : input
  if (Number.isNaN(date.getTime())) {
    return ''
  }
  const diffSeconds = Math.round((date.getTime() - Date.now()) / 1000)
  const formatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
  if (Math.abs(diffSeconds) < 60) {
    return formatter.format(diffSeconds, 'second')
  }
  const diffMinutes = Math.round(diffSeconds / 60)
  if (Math.abs(diffMinutes) < 60) {
    return formatter.format(diffMinutes, 'minute')
  }
  const diffHours = Math.round(diffMinutes / 60)
  if (Math.abs(diffHours) < 24) {
    return formatter.format(diffHours, 'hour')
  }
  return formatter.format(Math.round(diffHours / 24), 'day')
}

/**
 * Convert arbitrary text into a URL-safe kebab-case slug.
 */
export function toSlug(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\\u0300-\\u036F]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
`
  writeFileSync(formatPath, fallbackFormat, 'utf8')
}

function runPnpm(args) {
  if (IS_DRY_RUN) return
  try {
    execFileSync('pnpm', args, { cwd: ROOT, stdio: 'pipe', encoding: 'utf8' })
  }
  catch (error) {
    const stderr = error && typeof error === 'object' && 'stderr' in error ? String(error.stderr).trim() : ''
    throw new Error(stderr || `pnpm ${args.join(' ')} failed`, { cause: error })
  }
}

function exitOnCancel(value) {
  if (p.isCancel(value)) {
    p.cancel('Setup cancelled. No files were changed.')
    process.exit(0)
  }
}

async function main() {
  if (process.stdout.isTTY) {
    console.clear()
  }

  p.intro(
    `${pc.bgGreen(pc.black(' nuxt-agentic-starter '))} ${pc.dim('Project setup')}${IS_DRY_RUN ? pc.yellow(' [dry-run]') : ''}`,
  )

  const folderSlug = toSlug(basename(ROOT))
  const defaultSlug = folderSlug && folderSlug !== 'nuxt-agentic-starter' ? folderSlug : 'my-nuxt-app'

  const identity = await p.group(
    {
      slug: () =>
        p.text({
          message: 'Project and Cloudflare Worker slug',
          placeholder: defaultSlug,
          defaultValue: defaultSlug,
          validate(value) {
            const cleaned = toSlug(value || defaultSlug)
            if (!cleaned || !/^[a-z0-9][a-z0-9-]{1,62}$/.test(cleaned)) {
              return 'Use 2 to 63 lowercase letters, numbers, or hyphens.'
            }
          },
        }),
      title: ({ results }) =>
        p.text({
          message: 'Display title',
          placeholder: toTitle(toSlug(results.slug || defaultSlug)),
          defaultValue: toTitle(toSlug(results.slug || defaultSlug)),
        }),
      description: () =>
        p.text({
          message: 'One-sentence description',
          placeholder: 'Web application built with Nuxt 4 and Cloudflare Workers.',
          defaultValue: 'Web application built with Nuxt 4 and Cloudflare Workers.',
        }),
      siteUrl: ({ results }) =>
        p.text({
          message: 'Production site URL',
          placeholder: `https://${toSlug(results.slug || defaultSlug)}.example.com`,
          defaultValue: `https://${toSlug(results.slug || defaultSlug)}.example.com`,
          validate(value) {
            if (!value) return
            try {
              const parsed = new URL(value)
              if (!parsed.protocol.startsWith('http')) {
                return 'Enter a full URL starting with https:// or http://'
              }
            }
            catch {
              return 'Enter a full URL starting with https:// or http://'
            }
          },
        }),
      author: () =>
        p.text({
          message: 'Author name (used in MIT License)',
          placeholder: 'Your Name',
          defaultValue: 'Your Name',
        }),
    },
    {
      onCancel: () => {
        p.cancel('Setup cancelled. No files were changed.')
        process.exit(0)
      },
    },
  )

  const deployMethod = await p.select({
    message: 'Cloudflare Workers deployment method',
    options: [
      {
        value: 'dashboard',
        label: 'Cloudflare Dashboard (Workers Builds, recommended)',
        hint: 'Zero secrets, automatic PR previews (removes deploy.yml to prevent double deploys)',
      },
      {
        value: 'github-actions',
        label: 'GitHub Actions (.github/workflows/deploy.yml)',
        hint: 'Deploy on push to main with CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID',
      },
    ],
  })
  exitOnCancel(deployMethod)

  const includeReleases = await p.confirm({
    message: 'Include automated GitHub Releases and changelog (git-cliff)?',
    initialValue: true,
  })
  exitOnCancel(includeReleases)

  const installAgentSkills = await p.confirm({
    message: 'Install latest agent skills into .agents/skills/ (Nuxt, Nuxt UI, Pinia, Cloudflare, writing)?',
    initialValue: true,
  })
  exitOnCancel(installAgentSkills)

  const selectedPacks = await p.multiselect({
    message: 'Install optional feature packs (optional)',
    options: OPTIONAL_PACKS.map(pack => ({
      value: pack.value,
      label: pack.label,
      hint: pack.hint,
    })),
    required: false,
  })
  exitOnCancel(selectedPacks)

  const packagesToRemove = await p.multiselect({
    message: 'Remove pre-installed extras you will not use (optional)',
    options: REMOVABLE_EXTRAS,
    required: false,
  })
  exitOnCancel(packagesToRemove)

  const slug = toSlug(identity.slug)
  const title = identity.title.trim()
  const description = identity.description.trim()
  const siteUrl = identity.siteUrl.trim().replace(/\/$/, '')
  const author = identity.author.trim()
  const year = String(new Date().getUTCFullYear())

  p.note(
    [
      `${pc.dim('Slug:')}        ${pc.bold(slug)}`,
      `${pc.dim('Title:')}       ${title}`,
      `${pc.dim('URL:')}         ${siteUrl}`,
      `${pc.dim('Deploy:')}      ${deployMethod === 'dashboard' ? 'Cloudflare Dashboard (removes deploy.yml)' : 'GitHub Actions (.github/workflows/deploy.yml)'}`,
      `${pc.dim('Releases:')}    ${includeReleases ? 'git-cliff + .github/workflows/release.yml + CHANGELOG.md' : 'none (removes cliff.toml and release.yml)'}`,
      `${pc.dim('Skills:')}      ${installAgentSkills ? 'install latest into .agents/skills/' : 'skip (run pnpm skills:sync later)'}`,
      `${pc.dim('Add packs:')}   ${selectedPacks.length > 0 ? selectedPacks.join(', ') : 'none'}`,
      `${pc.dim('Remove:')}      ${packagesToRemove.length > 0 ? packagesToRemove.join(', ') : 'none'}`,
    ].join('\n'),
    'Review changes',
  )

  const confirmed = await p.confirm({
    message: IS_DRY_RUN ? 'Run dry-run preview?' : 'Apply these changes?',
    initialValue: true,
  })
  exitOnCancel(confirmed)
  if (!confirmed) {
    p.cancel('Setup cancelled. No files were changed.')
    process.exit(0)
  }

  const spinner = p.spinner()
  spinner.start('Updating project metadata and configuration')

  // Replace the full example URL before replacing the bare starter slug so the URL pattern still matches.
  const sharedReplacements = [
    ['https://nuxt-agentic-starter.example.com', siteUrl],
    ['nuxt-agentic-starter', slug],
    ['Nuxt Agentic Starter', title],
  ]

  for (const file of [
    'wrangler.jsonc',
    'nuxt.config.ts',
    'cliff.toml',
    'app/components/layout/AppHeader.vue',
    'app/composables/useAppSeo.ts',
    'app/components/OgImage/Default.takumi.vue',
    'app/pages/index.vue',
    'server/api/health.get.ts',
    'tests/nuxt/health.test.ts',
    'AGENTS.md',
    'DESIGN.md',
    'PRODUCT.md',
    'README.md',
    'docs/ARCHITECTURE.md',
  ]) {
    replaceInFile(file, sharedReplacements)
  }

  const removePlaywright = packagesToRemove.includes('playwright-e2e')

  updatePackageJson(slug, description, includeReleases, removePlaywright)
  updateSiteDescription(description)
  replaceInFile('LICENSE', [
    ['2026 <Your Name>', `${year} ${author}`],
    ['<Your Name>', author],
  ])

  if (deployMethod === 'dashboard') {
    removeFileIfExists('.github/workflows/deploy.yml')
  }

  if (includeReleases) {
    createStarterChangelog(title)
  }
  else {
    removeFileIfExists('cliff.toml')
    removeFileIfExists('.github/workflows/release.yml')
    removeFileIfExists('CHANGELOG.md')
  }

  // Remove starter-only preview images when initializing a new project.
  removeFileIfExists('docs/screenshots')
  removeFileIfExists('docs/social-preview.png')
  stripStarterPreviewFromReadme()

  if (removePlaywright) {
    removeFileIfExists('playwright.config.ts')
    removeFileIfExists('tests/e2e')
  }

  spinner.stop('Project metadata updated')

  if (selectedPacks.length > 0) {
    const packs = OPTIONAL_PACKS.filter(pack => selectedPacks.includes(pack.value))
    const deps = packs.flatMap(pack => pack.deps)
    const devDeps = packs.flatMap(pack => pack.devDeps)
    const nuxtModules = packs.flatMap(pack => pack.nuxtModules)

    spinner.start(`Installing ${packs.map(pk => pk.label).join(', ')}`)
    try {
      if (deps.length > 0) runPnpm(['add', ...deps])
      if (devDeps.length > 0) runPnpm(['add', '-D', ...devDeps])
      addNuxtModules(nuxtModules)
      if (selectedPacks.includes('ui-sdk-uispace')) {
        setupUiSpacePack()
      }
      spinner.stop('Optional packs installed and registered')
    }
    catch (error) {
      spinner.stop('Package installation failed', 1)
      throw error
    }
  }

  if (packagesToRemove.length > 0) {
    const npmToRemove = packagesToRemove.flatMap(pkg =>
      pkg === 'playwright-e2e' ? ['@playwright/test', '@axe-core/playwright'] : [pkg],
    )
    spinner.start(`Removing ${npmToRemove.join(', ')}`)
    try {
      if (packagesToRemove.includes('@formkit/auto-animate')) {
        cleanupRemovedAutoAnimate()
      }
      if (packagesToRemove.includes('date-fns')) {
        cleanupRemovedDateFns()
      }
      runPnpm(['remove', ...npmToRemove])
      spinner.stop('Unused extras removed')
    }
    catch (error) {
      spinner.stop('Package removal failed', 1)
      throw error
    }
  }

  if (installAgentSkills) {
    spinner.start('Installing latest agent skills into .agents/skills/')
    try {
      syncSkills({ cwd: ROOT, dryRun: IS_DRY_RUN, stdio: 'pipe' })
      spinner.stop('Agent skills installed')
    }
    catch (error) {
      spinner.stop('Agent skill installation failed (run pnpm skills:sync to retry)', 1)
      p.log.warn(error instanceof Error ? error.message : String(error))
    }
  }

  const deployStep = deployMethod === 'dashboard'
    ? `Connect Git in CF:    ${pc.bold('Workers & Pages -> Import repo')} ${pc.dim('(NODE_VERSION=26, NUXT_APP_SECRET)')}`
    : `Set GitHub secrets:   ${pc.bold('CLOUDFLARE_API_TOKEN')}, ${pc.bold('CLOUDFLARE_ACCOUNT_ID')}, ${pc.bold('NUXT_APP_SECRET')}`

  const rawSteps = [
    `Define product/UI:    ${pc.bold('$impeccable init')} and ${pc.bold('$impeccable shape')}`,
    `Brand logo and icons: edit ${pc.bold('public/logo.svg')}, copy to ${pc.bold('public/favicon.svg')}, run ${pc.bold('pnpm icons:generate')}`,
    `Start dev server:     ${pc.bold('pnpm dev')}`,
    `Run quality gates:    ${pc.bold('pnpm lint && pnpm typecheck && pnpm test && pnpm build')}`,
    deployStep,
  ]
  if (selectedPacks.includes('ui-sdk-uispace')) {
    rawSteps.push(`Add uispace pieces:   ${pc.bold('pnpm dlx shadcn-vue@latest add @uispace/<name>')} ${pc.dim('(optional MCP: https://uispace.dev/mcp)')}`)
  }
  if (!removePlaywright) {
    rawSteps.push(`Browser E2E + Axe:    ${pc.bold('pnpm exec playwright install chromium')} then ${pc.bold('pnpm test:e2e')}`)
  }

  const nextSteps = rawSteps.map((step, index) => `${pc.cyan(`${index + 1}.`)} ${step}`)

  p.note(nextSteps.join('\n'), 'Next steps')

  p.outro(
    IS_DRY_RUN
      ? pc.yellow('Dry run finished. No files were changed.')
      : pc.green(`${title} (${slug}) is ready.`),
  )
}

main().catch((error) => {
  p.log.error(error instanceof Error ? error.message : String(error))
  process.exit(1)
})
