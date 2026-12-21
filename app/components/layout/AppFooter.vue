<script setup lang="ts">
import { UFooter } from '#components'

const year = new Date().getUTCFullYear()

const footerLinks = [
  { label: 'llms.txt', href: '/llms.txt' },
  { label: 'index.md', href: '/index.md' },
  { label: 'sitemap.xml', href: '/sitemap.xml' },
  { label: 'robots.txt', href: '/robots.txt' },
] as const
</script>

<template>
  <UFooter
    :ui="{
      root: 'border-t border-[var(--surface-rule)]',
      container: 'max-w-4xl py-6 lg:py-6',
    }"
  >
    <template #left>
      <p class="text-xs text-[var(--ink-muted)]">
        MIT License, {{ year }}. Built with Nuxt 4 and Cloudflare Workers.
      </p>
    </template>

    <template #right>
      <div class="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-tabular text-xs text-[var(--ink-muted)]">
        <a
          v-for="link in footerLinks"
          :key="link.href"
          :href="link.href"
          class="py-1 hover:text-[var(--ink-primary)] transition-colors"
        >
          {{ link.label }}
        </a>
      </div>
    </template>
  </UFooter>
</template>
