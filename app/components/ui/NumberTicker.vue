<script setup lang="ts">
const props = withDefaults(defineProps<{
  value: number
  prefix?: string
  suffix?: string
}>(), {
  prefix: '',
  suffix: '',
})

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const

const formatted = computed(() => `${props.prefix}${props.value}${props.suffix}`)

const characters = computed(() => {
  return String(props.value).split('').map((char, index) => ({
    key: `${index}-${/\d/.test(char) ? 'd' : char}`,
    char,
    digit: /\d/.test(char) ? Number(char) : null,
  }))
})
</script>

<template>
  <span class="inline-flex items-baseline font-mono-tabular">
    <span class="sr-only">{{ formatted }}</span>
    <span
      aria-hidden="true"
      class="inline-flex items-baseline"
    >
      <span
        v-if="prefix"
        class="whitespace-pre"
      >{{ prefix }}</span>
      <span
        v-for="item in characters"
        :key="item.key"
        class="inline-block overflow-hidden h-[1.15em] leading-[1.15em] align-bottom"
      >
        <span
          v-if="item.digit !== null"
          class="flex flex-col will-change-transform"
          :style="{
            transform: `translateY(${item.digit * -1.15}em)`,
            transition: 'transform var(--spring-bouncy-duration) var(--spring-bouncy)',
          }"
        >
          <span
            v-for="digit in DIGITS"
            :key="digit"
            class="h-[1.15em] leading-[1.15em]"
          >
            {{ digit }}
          </span>
        </span>
        <span v-else>{{ item.char }}</span>
      </span>
      <span
        v-if="suffix"
        class="whitespace-pre"
      >{{ suffix }}</span>
    </span>
  </span>
</template>
