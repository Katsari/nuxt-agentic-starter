import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa']

test.describe('Home page', () => {
  test('hydrates cleanly and checks /api/health without runtime errors', async ({ page }) => {
    const pageErrors: string[] = []
    const consoleErrors: string[] = []
    page.on('pageerror', error => pageErrors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') {
        consoleErrors.push(message.text())
      }
    })

    await page.goto('/')

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Edge API responding' })).toBeVisible()

    // Trigger a live Pinia + Pinia Colada interaction using a semantic button locator.
    await page.getByRole('button', { name: 'Check edge health' }).click()
    await expect(page.getByText('checks 1')).toBeVisible()

    expect(pageErrors).toEqual([])
    expect(consoleErrors).toEqual([])
  })

  test('switches overview tabs by pointer and keyboard', async ({ page }) => {
    await page.goto('/')

    const agentTab = page.getByRole('tab', { name: 'Agent files' })
    const startTab = page.getByRole('tab', { name: 'Quick start' })

    await agentTab.click()
    await expect(agentTab).toHaveAttribute('aria-selected', 'true')
    await expect(page.getByRole('link', { name: /\/llms\.txt/i })).toBeVisible()

    await agentTab.press('ArrowRight')
    await expect(startTab).toHaveAttribute('aria-selected', 'true')
    await expect(page.getByRole('button', { name: 'Copy command pnpm setup' })).toBeVisible()
  })

  for (const colorScheme of ['light', 'dark'] as const) {
    test(`passes WCAG 2.1 and 2.2 AA accessibility audit in ${colorScheme} mode`, async ({ page }, testInfo) => {
      await page.emulateMedia({ colorScheme })
      await page.goto('/')
      await expect(page.getByRole('heading', { name: 'Edge API responding' })).toBeVisible()

      const results = await new AxeBuilder({ page })
        .withTags(WCAG_TAGS)
        .analyze()

      if (results.violations.length > 0) {
        await testInfo.attach(`axe-violations-${colorScheme}.json`, {
          body: JSON.stringify(results.violations, null, 2),
          contentType: 'application/json',
        })
      }

      expect(results.violations).toEqual([])
    })
  }
})
