#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const ROOT = resolve(import.meta.dirname, '..')

const BASE_SKILL_SOURCES = [
  {
    source: 'onmax/nuxt-skills',
    skills: ['nuxt', 'nuxt-ui', 'pinia', 'vue-best-practices', 'vue-testing-best-practices'],
  },
  {
    source: 'cloudflare/skills',
    skills: ['frameworks-on-cloudflare', 'web-perf'],
  },
  {
    source: 'Katsari/clear-writing-kit',
    skills: ['clear-writing-kit'],
  },
]

const OPTIONAL_PACKAGE_SKILLS = [
  { dep: '@comark/nuxt', source: 'onmax/nuxt-skills', skill: 'comark' },
  { dep: '@nuxt/content', source: 'onmax/nuxt-skills', skill: 'nuxt-content' },
  { dep: '@nuxtjs/i18n', source: 'onmax/nuxt-skills', skill: 'nuxt-i18n' },
  { dep: '@ui-sdk/vue', source: 'vercel-labs/ui', skill: 'ui-sdk' },
  { dep: '@uispace/core', source: 'zernonia/uispace', skill: 'uispace' },
]

function detectInstalledDeps(cwd) {
  const pkgPath = resolve(cwd, 'package.json')
  if (!existsSync(pkgPath)) return new Set()
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
  return new Set([
    ...Object.keys(pkg.dependencies ?? {}),
    ...Object.keys(pkg.devDependencies ?? {}),
  ])
}

export function resolveSkillPlan(cwd = ROOT) {
  const installedDeps = detectInstalledDeps(cwd)
  const bySource = new Map(
    BASE_SKILL_SOURCES.map(entry => [entry.source, new Set(entry.skills)]),
  )

  for (const item of OPTIONAL_PACKAGE_SKILLS) {
    if (!installedDeps.has(item.dep)) continue
    if (!bySource.has(item.source)) {
      bySource.set(item.source, new Set())
    }
    bySource.get(item.source).add(item.skill)
  }

  return [...bySource.entries()].map(([source, skills]) => ({
    source,
    skills: [...skills],
  }))
}

export function syncSkills({ cwd = ROOT, dryRun = false, stdio = 'inherit' } = {}) {
  const plan = resolveSkillPlan(cwd)

  for (const { source, skills } of plan) {
    // Use the universal .agents/skills/ target (-a codex) without creating extra agent dot-folders.
    const args = [
      '--yes',
      'skills',
      'add',
      source,
      '-p',
      '-s',
      ...skills,
      '-a',
      'codex',
      '-y',
      '--no-lockfile',
      '--no-telemetry',
      '--no-gitignore',
    ]

    if (dryRun) {
      console.log(`[dry-run] npx ${args.join(' ')}`)
      continue
    }

    try {
      execFileSync('npx', args, { cwd, stdio, encoding: 'utf8' })
    }
    catch (error) {
      const stderr = error && typeof error === 'object' && 'stderr' in error ? String(error.stderr).trim() : ''
      throw new Error(stderr || `Failed to install skills from ${source}`, { cause: error })
    }
  }

  return plan
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirectRun) {
  const dryRun = process.argv.includes('--dry-run')
  syncSkills({ dryRun })
}
