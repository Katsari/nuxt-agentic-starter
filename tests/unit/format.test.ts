import { describe, expect, it } from 'vitest'
import { formatDisplayDate, toSlug } from '../../shared/utils/format'

describe('shared/utils/format', () => {
  it('formats ISO dates cleanly', () => {
    expect(formatDisplayDate('2026-12-21T12:00:00.000Z', 'yyyy-MM-dd')).toBe('2026-12-21')
  })

  it('returns empty string for invalid dates', () => {
    expect(formatDisplayDate('not-a-date')).toBe('')
  })

  it('normalizes accents and punctuation into kebab-case slugs', () => {
    expect(toSlug('Diseño & Animación IA 2026!')).toBe('diseno-animacion-ia-2026')
  })
})
