<script setup lang="ts">
import type { NuxtError } from '#app'
import { UApp, UButton } from '#components'

const props = defineProps<{
  error: NuxtError
}>()

const statusCode = computed(() => props.error.statusCode || 500)
const isNotFound = computed(() => statusCode.value === 404)

const heading = computed(() =>
  isNotFound.value ? 'Page not found' : 'Could not load this page',
)

const detail = computed(() =>
  isNotFound.value
    ? 'The page at this address does not exist or moved.'
    : props.error.statusMessage || 'The server returned an unexpected error. Reload the page or return home.',
)

function handleClearError() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <UApp>
    <main class="min-h-dvh flex items-center justify-center px-6 py-16 bg-default text-default">
      <div class="w-full max-w-md space-y-6">
        <p class="font-mono-tabular text-xs uppercase tracking-widest text-muted">
          Error {{ statusCode }}
        </p>
        <h1 class="font-display text-4xl sm:text-5xl tracking-tight text-highlighted">
          {{ heading }}
        </h1>
        <p class="text-sm leading-relaxed text-muted">
          {{ detail }}
        </p>
        <div class="flex flex-wrap items-center gap-3 pt-2">
          <UButton
            color="primary"
            icon="i-ci-arrow-left-md"
            label="Back to home"
            @click="handleClearError"
          />
          <UButton
            variant="ghost"
            color="neutral"
            icon="i-ci-refresh-02"
            label="Reload page"
            @click="reloadNuxtApp()"
          />
        </div>
      </div>
    </main>
  </UApp>
</template>
