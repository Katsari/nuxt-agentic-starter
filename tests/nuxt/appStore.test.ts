import { describe, expect, it } from 'vitest'
import { useAppStore } from '../../app/stores/useAppStore'

describe('useAppStore', () => {
  it('toggles density and tracks interactions', () => {
    const store = useAppStore()
    store.reset()

    expect(store.density).toBe('comfortable')
    expect(store.isCompact).toBe(false)

    store.toggleDensity()
    expect(store.density).toBe('compact')
    expect(store.isCompact).toBe(true)

    store.recordInteraction()
    expect(store.interactionCount).toBe(1)
  })
})
