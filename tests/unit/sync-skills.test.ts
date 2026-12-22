import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import { resolveSkillPlan } from '../../scripts/sync-skills.mjs'

const tempDirs: string[] = []

function makeTempProject(dependencies: Record<string, string>) {
  const dir = mkdtempSync(join(tmpdir(), 'nuxt-starter-skills-'))
  tempDirs.push(dir)
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ dependencies }), 'utf8')
  return dir
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop()
    if (dir) rmSync(dir, { recursive: true, force: true })
  }
})

describe('scripts/sync-skills', () => {
  it('omits optional ui-sdk and uispace skills when those packages are not installed', () => {
    const dir = makeTempProject({ '@nuxt/ui': '^4.13.3' })
    const plan = resolveSkillPlan(dir)
    const sources = plan.map(entry => entry.source)

    expect(sources).not.toContain('vercel-labs/ui')
    expect(sources).not.toContain('zernonia/uispace')
  })

  it('includes ui-sdk and uispace skills when their packages are installed', () => {
    const dir = makeTempProject({
      '@ui-sdk/vue': '^0.1.0-beta.1',
      '@uispace/core': '^0.1.0',
    })
    const plan = resolveSkillPlan(dir)

    expect(plan).toContainEqual({ source: 'vercel-labs/ui', skills: ['ui-sdk'] })
    expect(plan).toContainEqual({ source: 'zernonia/uispace', skills: ['uispace'] })
  })
})
