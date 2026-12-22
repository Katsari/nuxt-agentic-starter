import { beforeEach, describe, expect, it } from 'vitest'
import { useAppStore } from '../../app/stores/useAppStore'

// Reset shared Nuxt/Pinia state before each test to prevent cross-test leakage.
describe('useAppStore', () => {
  beforeEach(() => {
    useAppStore().reset()
  })

  it('toggles density between comfortable and compact', () => {
    const store = useAppStore()

    expect(store.density).toBe('comfortable')
    expect(store.isCompact).toBe(false)

    store.toggleDensity()
    expect(store.density).toBe('compact')
    expect(store.isCompact).toBe(true)
  })

  it('tracks and resets interaction count', () => {
    const store = useAppStore()

    store.recordInteraction()
    store.recordInteraction()
    expect(store.interactionCount).toBe(2)

    store.reset()
    expect(store.interactionCount).toBe(0)
  })
})
