import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import type { SlidingTabOption } from '../../app/components/ui/SlidingTabs.vue'
import SlidingTabs from '../../app/components/ui/SlidingTabs.vue'

type DemoTab = 'stack' | 'agent' | 'start'

const options: SlidingTabOption<DemoTab>[] = [
  { value: 'stack', label: 'Stack' },
  { value: 'agent', label: 'Agent files' },
  { value: 'start', label: 'Quick start' },
]

// Use mountSuspended for components that rely on Nuxt plugins, composables, or Nuxt UI.
describe('SlidingTabs', () => {
  it('marks the active tab with aria-selected and emits updates on click', async () => {
    const wrapper = await mountSuspended(SlidingTabs, {
      props: {
        modelValue: 'stack',
        options,
        label: 'Template sections',
      },
    })

    const tablist = wrapper.get('[role="tablist"]')
    expect(tablist.attributes('aria-label')).toBe('Template sections')

    const tabs = wrapper.findAll('[role="tab"]')
    expect(tabs).toHaveLength(3)
    expect(tabs[0]?.attributes('aria-selected')).toBe('true')
    expect(tabs[1]?.attributes('aria-selected')).toBe('false')

    await tabs[1]?.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['agent'])
  })

  it('supports ArrowRight, ArrowLeft, Home, and End keyboard navigation', async () => {
    const wrapper = await mountSuspended(SlidingTabs, {
      props: {
        modelValue: 'stack',
        options,
        label: 'Template sections',
      },
    })

    const tabs = wrapper.findAll('[role="tab"]')
    await tabs[0]?.trigger('keydown', { key: 'ArrowRight' })
    await tabs[0]?.trigger('keydown', { key: 'End' })
    await tabs[2]?.trigger('keydown', { key: 'Home' })
    await tabs[0]?.trigger('keydown', { key: 'ArrowLeft' })

    expect(wrapper.emitted('update:modelValue')).toEqual([
      ['agent'],
      ['start'],
      ['stack'],
      ['start'],
    ])
  })
})
