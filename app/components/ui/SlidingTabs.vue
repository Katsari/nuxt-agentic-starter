<script setup lang="ts" generic="T extends string">
import { UIcon } from '#components'
import Keycap from '~/components/ui/Keycap.vue'

export interface SlidingTabOption<V extends string = string> {
  value: V
  label: string
  icon?: string
  shortcut?: string
}

const props = withDefaults(defineProps<{
  options: SlidingTabOption<T>[]
  label: string
  fullWidth?: boolean
}>(), {
  fullWidth: false,
})

const modelValue = defineModel<T>({ required: true })

const containerRef = ref<HTMLDivElement | null>(null)
const buttonRefs = ref<Array<HTMLButtonElement | null>>([])
const pill = ref<{ left: number, width: number, ready: boolean }>({
  left: 0,
  width: 0,
  ready: false,
})

function measure() {
  const idx = props.options.findIndex(option => option.value === modelValue.value)
  const activeButton = idx >= 0 ? buttonRefs.value[idx] : null
  if (!activeButton) {
    pill.value = { left: 0, width: 0, ready: false }
    return
  }

  pill.value = {
    left: activeButton.offsetLeft,
    width: activeButton.offsetWidth,
    ready: true,
  }
}

function handleKeydown(idx: number, event: KeyboardEvent) {
  const count = props.options.length
  if (count <= 1) return

  let nextIdx = -1
  if (event.key === 'ArrowRight') nextIdx = (idx + 1) % count
  else if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + count) % count
  else if (event.key === 'Home') nextIdx = 0
  else if (event.key === 'End') nextIdx = count - 1

  if (nextIdx >= 0) {
    event.preventDefault()
    const nextOption = props.options[nextIdx]
    if (nextOption) {
      modelValue.value = nextOption.value
      nextTick(() => buttonRefs.value[nextIdx]?.focus())
    }
  }
}

useResizeObserver(containerRef, measure)

onMounted(() => {
  nextTick(measure)
})

watch(() => [modelValue.value, props.options], () => nextTick(measure), { deep: true })
</script>

<template>
  <div
    ref="containerRef"
    role="tablist"
    :aria-label="label"
    class="relative inline-flex items-center p-1 rounded-[11px] bg-[var(--surface-subtle)] select-none max-w-full overflow-x-auto"
    :class="fullWidth ? 'w-full flex' : ''"
  >
    <span
      v-if="pill.ready"
      aria-hidden="true"
      class="pointer-events-none absolute top-1 bottom-1 left-0 rounded-[8px] bg-[var(--surface-card)]"
      style="box-shadow: var(--shadow-pill); transition: transform var(--spring-snappy-duration) var(--spring-snappy), width var(--spring-snappy-duration) var(--spring-snappy);"
      :style="{
        transform: `translateX(${pill.left}px)`,
        width: `${pill.width}px`,
      }"
    />

    <button
      v-for="(option, idx) in options"
      :key="option.value"
      :ref="(el) => { buttonRefs[idx] = el as HTMLButtonElement | null }"
      type="button"
      role="tab"
      :aria-selected="modelValue === option.value"
      :tabindex="modelValue === option.value ? 0 : -1"
      class="relative z-10 inline-flex items-center justify-center gap-1.5 min-h-[38px] sm:min-h-[34px] px-3 sm:px-3.5 rounded-[8px] text-[13px] font-medium whitespace-nowrap cursor-pointer active:scale-[0.97] transition-[color,transform] duration-150"
      :class="[
        fullWidth ? 'flex-1' : '',
        modelValue === option.value
          ? 'text-[var(--ink-primary)]'
          : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]',
      ]"
      @click="modelValue = option.value"
      @keydown="handleKeydown(idx, $event)"
    >
      <UIcon
        v-if="option.icon"
        :name="option.icon"
        class="size-3.5 shrink-0"
        aria-hidden="true"
      />
      <span>{{ option.label }}</span>
      <Keycap
        v-if="option.shortcut"
        class="hidden sm:inline-flex ms-0.5 opacity-80"
      >
        {{ option.shortcut }}
      </Keycap>
    </button>
  </div>
</template>
