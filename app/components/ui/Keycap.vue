<script setup lang="ts">
withDefaults(defineProps<{
  decorative?: boolean
}>(), {
  decorative: true,
})
</script>

<template>
  <kbd
    :aria-hidden="decorative ? 'true' : undefined"
    class="inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 rounded-[5px] font-mono-tabular text-[11px] font-medium leading-none bg-[var(--surface-card)] text-[var(--ink-muted)] select-none"
    style="box-shadow: var(--shadow-pill);"
  >
    <slot />
  </kbd>
</template>
