<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import { NuxtLink, UButton, UColorModeButton, UHeader, UNavigationMenu } from '#components'
import AppLogo from '~/components/AppLogo.vue'

const navItems: NavigationMenuItem[] = [
  {
    label: 'llms.txt',
    to: '/llms.txt',
    target: '_blank',
    icon: 'i-ci-file-code',
  },
  {
    label: 'Health API',
    to: '/api/health',
    target: '_blank',
    icon: 'i-ci-terminal',
  },
]
</script>

<template>
  <UHeader
    toggle-side="right"
    :ui="{
      root: 'bg-[var(--surface-bg)]/90 backdrop-blur-md border-b border-[var(--surface-rule)]',
      container: 'max-w-4xl px-4 sm:px-6',
      header: 'px-4 sm:px-6 border-b border-[var(--surface-rule)]',
      toggle: 'sm:hidden min-h-10 min-w-10',
      content: 'sm:hidden bg-[var(--surface-bg)]',
      overlay: 'sm:hidden',
    }"
  >
    <template #left>
      <NuxtLink
        to="/"
        class="inline-flex items-center gap-2.5 min-w-0 text-[15px] font-medium text-[var(--ink-primary)] hover:opacity-80 transition-opacity rounded-md p-1 -ms-1"
      >
        <AppLogo />
        <span class="truncate tracking-[-0.015em]">nuxt-agentic-starter</span>
      </NuxtLink>
    </template>

    <template #right>
      <UButton
        v-for="item in navItems"
        :key="item.label"
        :to="item.to"
        :target="item.target"
        :icon="item.icon"
        :label="item.label"
        variant="ghost"
        color="neutral"
        size="sm"
        class="hidden sm:inline-flex font-mono-tabular text-xs active:scale-[0.97] transition-transform"
      />

      <UColorModeButton
        size="sm"
        class="min-h-10 min-w-10 sm:min-h-8 sm:min-w-8 active:scale-[0.95] transition-transform"
      />
    </template>

    <template #body>
      <UNavigationMenu
        :items="navItems"
        orientation="vertical"
        class="-mx-2.5"
      />
    </template>
  </UHeader>
</template>
