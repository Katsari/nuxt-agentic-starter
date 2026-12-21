<script setup lang="ts">
import {
  NuxtLayout,
  NuxtLoadingIndicator,
  NuxtPage,
  NuxtRouteAnnouncer,
  UApp,
} from '#components'

const colorMode = useColorMode()
const runtimeConfig = useRuntimeConfig()

if (runtimeConfig.public.cfAnalyticsToken) {
  useScriptCloudflareWebAnalytics({
    token: runtimeConfig.public.cfAnalyticsToken,
  })
}

const themeColor = computed(() => (colorMode.value === 'dark' ? '#09090B' : '#FAF9F6'))

useHead({
  meta: [
    { key: 'theme-color', name: 'theme-color', content: themeColor },
  ],
})
</script>

<template>
  <UApp>
    <NuxtRouteAnnouncer />
    <NuxtLoadingIndicator color="var(--ui-primary)" :height="2" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
