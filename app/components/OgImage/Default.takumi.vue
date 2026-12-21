<script setup lang="ts">
withDefaults(defineProps<{
  eyebrow?: string
  title?: string
  description?: string
}>(), {
  eyebrow: 'Nuxt Agentic Starter',
  title: 'Ship fast on Cloudflare Workers',
  description: 'Agent-native Nuxt 4 template with Nuxt UI v4, Pinia Colada, evlog, Coolicons, and local fonts.',
})
</script>

<template>
  <div
    style="
      width: 1200px;
      height: 630px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 64px 72px;
      background-color: #0F172A;
      color: #F8FAFC;
      font-family: 'Schibsted Grotesk', sans-serif;
    "
  >
    <div style="display: flex; align-items: center; gap: 14px;">
      <div style="width: 14px; height: 14px; border-radius: 9999px; background-color: #10B968;" />
      <span style="font-size: 22px; letter-spacing: 0.08em; text-transform: uppercase; color: #94A3B8;">
        {{ eyebrow }}
      </span>
    </div>

    <div style="display: flex; flex-direction: column; gap: 20px; max-width: 980px;">
      <h1 style="font-size: 72px; line-height: 1.05; font-weight: 600; margin: 0; color: #F8FAFC;">
        {{ title }}
      </h1>
      <p style="font-size: 28px; line-height: 1.4; margin: 0; color: #CBD5E1;">
        {{ description }}
      </p>
    </div>

    <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #1E293B; padding-top: 24px;">
      <span style="font-size: 20px; color: #10B968;">Nuxt 4 · Nuxt UI v4 · Cloudflare Workers</span>
      <span style="font-size: 20px; color: #64748B;">llms.txt · SEO · evlog</span>
    </div>
  </div>
</template>
