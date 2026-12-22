<script setup lang="ts">
import { UIcon } from '#components'

const props = withDefaults(defineProps<{
  title: string
  code: string
  badge?: string
  copyLabel?: string
  maxHeight?: string
}>(), {
  badge: '',
  copyLabel: 'Copy snippet',
  maxHeight: '14rem',
})

const { copy, copied } = useClipboard({ copiedDuring: 1800 })

async function handleCopy() {
  await copy(props.code)
}
</script>

<template>
  <div
    class="rounded-[12px] bg-[var(--surface-card)] overflow-hidden"
    style="box-shadow: var(--shadow-raised);"
  >
    <div class="flex items-center justify-between gap-3 px-3.5 py-2 border-b border-[var(--surface-rule)] bg-[var(--surface-subtle)]/55">
      <div class="flex items-center gap-2 min-w-0">
        <span
          class="inline-block size-2 rounded-full bg-[var(--accent-solid)] shrink-0"
          aria-hidden="true"
        />
        <span class="font-mono-tabular text-xs font-medium text-[var(--ink-primary)] truncate">
          {{ title }}
        </span>
        <span
          v-if="badge"
          class="font-mono-tabular text-[11px] px-1.5 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent-ink)] shrink-0"
        >
          {{ badge }}
        </span>
      </div>

      <button
        type="button"
        class="inline-flex items-center gap-1.5 px-2 py-1 rounded-md font-mono-tabular text-[11px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer active:scale-[0.97] shrink-0"
        :aria-label="copyLabel"
        @click="handleCopy"
      >
        <UIcon
          :name="copied ? 'i-ci-check' : 'i-ci-copy'"
          class="size-3.5"
          aria-hidden="true"
        />
        <span>{{ copied ? 'Copied' : 'Copy' }}</span>
      </button>
    </div>

    <pre
      class="p-3.5 overflow-auto font-mono-tabular text-xs leading-[1.6] text-[var(--ink-primary)]"
      :style="{ maxHeight }"
    ><code>{{ code }}</code></pre>
  </div>
</template>
