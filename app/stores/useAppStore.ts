export type UiDensity = 'comfortable' | 'compact'

/**
 * UI preference store persisted to cookies so SSR and client renders match without hydration warnings.
 */
export const useAppStore = defineStore('app', () => {
  const density = ref<UiDensity>('comfortable')
  const sidebarOpen = ref(false)
  const interactionCount = ref(0)

  const isCompact = computed(() => density.value === 'compact')

  function toggleDensity() {
    density.value = density.value === 'comfortable' ? 'compact' : 'comfortable'
  }

  function recordInteraction() {
    interactionCount.value += 1
  }

  function reset() {
    density.value = 'comfortable'
    sidebarOpen.value = false
    interactionCount.value = 0
  }

  return {
    density,
    sidebarOpen,
    interactionCount,
    isCompact,
    toggleDensity,
    recordInteraction,
    reset,
  }
}, {
  persist: {
    pick: ['density'],
  },
})
