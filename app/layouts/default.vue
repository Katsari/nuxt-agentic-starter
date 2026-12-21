<script setup lang="ts">
import { UMain } from '#components'
import AppFooter from '~/components/layout/AppFooter.vue'
import AppHeader from '~/components/layout/AppHeader.vue'
</script>

<template>
  <div class="min-h-dvh flex flex-col bg-[var(--surface-bg)] text-[var(--ink-primary)]">
    <a href="#main-content" class="skip-link">
      Skip to main content
    </a>

    <AppHeader />

    <UMain id="main-content" class="flex-1 min-h-0">
      <slot />
    </UMain>

    <AppFooter />
  </div>
</template>
