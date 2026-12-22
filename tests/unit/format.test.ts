import { describe, expect, it } from 'vitest'
import { formatDisplayDate, formatRelativeTime, toSlug } from '../../shared/utils/format'

// Pure unit tests run in the fast Node project (no Nuxt runtime boot).
describe('shared/utils/format', () => {
  it('formats ISO dates with default and custom patterns', () => {
    expect(formatDisplayDate('2026-12-21T12:00:00.000Z', 'yyyy-MM-dd')).toBe('2026-12-21')
    expect(formatDisplayDate(new Date('2026-01-05T12:00:00.000Z'), 'dd MMM yyyy')).toBe('05 Jan 2026')
  })

  it('returns an empty string for invalid date inputs', () => {
    expect(formatDisplayDate('not-a-date')).toBe('')
    expect(formatRelativeTime('not-a-date')).toBe('')
  })

  it('formats recent dates as human-readable relative strings', () => {
    const twoMinutesAgo = new Date(Date.now() - 2 * 60_000)
    expect(formatRelativeTime(twoMinutesAgo)).toMatch(/minute/i)
  })

  it('normalizes accents and punctuation into kebab-case slugs', () => {
    expect(toSlug('Diseño & Animación IA 2026!')).toBe('diseno-animacion-ia-2026')
    expect(toSlug('  ---Hello   World---  ')).toBe('hello-world')
  })
})
