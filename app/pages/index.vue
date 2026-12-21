<script setup lang="ts">
import { UButton, UContainer, UIcon } from '#components'
import type { SlidingTabOption } from '~/components/ui/SlidingTabs.vue'
import SlidingTabs from '~/components/ui/SlidingTabs.vue'
import { healthQueryOptions } from '~/queries/health'

useAppSeo({
  title: 'Agent-Native Nuxt 4 Template',
  description: 'Opinionated Nuxt 4 starter template for Cloudflare Workers with Nuxt UI v4, local Google Fonts and Coolicons, Pinia Colada, structured JSON logging, and llms.txt.',
  ogEyebrow: 'Nuxt 4 · Cloudflare Workers · Agent-Native',
  ogTitle: 'Nuxt Agentic Starter',
})

const appStore = useAppStore()
const toast = useToast()
const { copy: copyText, copied, text: copiedText } = useClipboard({ copiedDuring: 1800 })
const { data: health, status: healthStatus, refresh: refreshHealth } = useQuery(healthQueryOptions)

type OverviewTab = 'stack' | 'agent' | 'start'

const activeView = ref<OverviewTab>('stack')

const viewTabs: SlidingTabOption<OverviewTab>[] = [
  { value: 'stack', label: 'Stack', icon: 'i-ci-layers' },
  { value: 'agent', label: 'Agent files', icon: 'i-ci-file-code' },
  { value: 'start', label: 'Quick start', icon: 'i-ci-terminal' },
]

const stackRows = [
  {
    area: 'UI and typography',
    packages: '@nuxt/ui v4, Tailwind CSS v4, @nuxt/fonts, @iconify-json/ci',
    detail: 'Semantic tokens, locally bundled Coolicons, and preloaded latin Google Fonts with zero external CDN requests.',
  },
  {
    area: 'State and queries',
    packages: '@pinia/nuxt, pinia-plugin-persistedstate, @pinia/colada-nuxt, zod',
    detail: 'Cookie-persisted Setup Stores for SSR parity, deduplicated async queries, and shared client/server validation.',
  },
  {
    area: 'Logging and security',
    packages: 'evlog, nuxt-security, @nuxt/scripts, @nuxt/hints',
    detail: 'Single-line JSON wide events in production (or EVLOG_JSON=1 in dev), PII redaction, and Workers-safe CSP headers.',
  },
  {
    area: 'Motion and utilities',
    packages: 'motion-v, @formkit/auto-animate, @vueuse/nuxt, es-toolkit, date-fns',
    detail: 'Tree-shakeable primitives that cost 0 KB until imported.',
  },
] as const

const agentRoutes = [
  {
    path: '/llms.txt',
    purpose: 'Site summary and Markdown index for agents',
  },
  {
    path: '/llms-full.txt',
    purpose: 'Full prerendered site content in Markdown',
  },
  {
    path: '/index.md',
    purpose: 'Clean Markdown twin returned on Accept: text/markdown',
  },
  {
    path: '/robots.txt',
    purpose: 'Declares Content-Signal: ai-train=no, search=yes, ai-input=yes',
  },
] as const

const quickStartSteps = [
  {
    command: 'pnpm setup',
    note: 'Rename the Worker, set site metadata, choose Cloudflare Dashboard or GitHub Actions deploy, and toggle optional packs.',
  },
  {
    command: '$impeccable init',
    note: 'Replace the starter PRODUCT.md and DESIGN.md with your product identity before building feature pages.',
  },
  {
    command: 'pnpm cf:preview',
    note: 'Build and inspect the live Cloudflare Workers bundle locally on workerd.',
  },
] as const

async function handleCopyCommand(command: string) {
  await copyText(command)
  toast.add({
    title: 'Command copied',
    description: command,
    icon: 'i-ci-circle-check',
    color: 'primary',
  })
}

function handleCheckHealth() {
  appStore.recordInteraction()
  refreshHealth()
  toast.add({
    title: 'Edge health checked',
    description: 'Logged with evlog on /api/health and cached in Pinia Colada.',
    icon: 'i-ci-circle-check',
    color: 'primary',
  })
}
</script>

<template>
  <UContainer class="max-w-4xl py-10 sm:py-16 lg:py-20 space-y-12 sm:space-y-16">
    <section class="space-y-6">
      <h1 class="font-display font-semibold text-[clamp(2.25rem,6.5vw,3.75rem)] leading-[1.06] tracking-[-0.03em] text-[var(--ink-primary)] max-w-[16ch]">
        Start fast, stay <span class="text-[var(--accent-solid)]">readable</span>, ship to the edge.
      </h1>

      <p class="text-[15px] sm:text-[17px] leading-[1.65] text-[var(--ink-muted)] max-w-[60ch]">
        An opinionated Nuxt 4 starter for Cloudflare Workers. Local Google Fonts, bundled Coolicons,
        Pinia with Colada, structured JSON logs with <code class="font-mono-tabular text-[0.88em] px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] text-[var(--ink-primary)]">evlog</code>,
        and built-in <code class="font-mono-tabular text-[0.88em] px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] text-[var(--ink-primary)]">llms.txt</code> discovery.
      </p>

      <div class="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-1">
        <UButton
          color="primary"
          size="md"
          icon="i-ci-refresh-02"
          :loading="healthStatus === 'pending'"
          label="Check edge health"
          class="w-full sm:w-auto justify-center min-h-11 sm:min-h-10 active:scale-[0.98] transition-transform"
          @click="handleCheckHealth"
        />
        <UButton
          variant="soft"
          color="neutral"
          size="md"
          icon="i-ci-settings"
          :label="`Spacing: ${appStore.density}`"
          class="w-full sm:w-auto justify-center min-h-11 sm:min-h-10 bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink-primary)] active:scale-[0.98] transition-transform"
          @click="appStore.toggleDensity()"
        />
        <UButton
          to="/llms.txt"
          target="_blank"
          variant="ghost"
          color="neutral"
          size="md"
          trailing-icon="i-ci-arrow-up-right-md"
          label="Open llms.txt"
          class="w-full sm:w-auto justify-center min-h-11 sm:min-h-10 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] active:scale-[0.98] transition-transform"
        />
      </div>
    </section>

    <section
      aria-labelledby="status-heading"
      class="surface-tint p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div class="flex items-start sm:items-center gap-3 min-w-0">
        <span
          class="mt-0.5 sm:mt-0 inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-ink)]"
          aria-hidden="true"
        >
          <UIcon name="i-ci-shield-check" class="size-4" />
        </span>
        <div class="min-w-0 space-y-0.5">
          <h2 id="status-heading" class="text-sm font-medium text-[var(--ink-primary)]">
            {{ health?.status === 'ok' ? 'Edge API responding' : 'Checking /api/health...' }}
          </h2>
          <p class="text-xs text-[var(--ink-muted)] truncate">
            <template v-if="health">
              Runtime <span class="font-mono-tabular text-[var(--ink-primary)]">{{ health.runtime }}</span>,
              env <span class="font-mono-tabular text-[var(--ink-primary)]">{{ health.environment }}</span>
            </template>
            <template v-else>
              Querying /api/health via Pinia Colada
            </template>
          </p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2 font-mono-tabular text-xs">
        <span class="px-2.5 py-1 rounded-md bg-[var(--surface-card)] text-[var(--ink-muted)]">
          checks {{ appStore.interactionCount }}
        </span>
        <span class="px-2.5 py-1 rounded-md bg-[var(--surface-card)] text-[var(--ink-muted)]">
          {{ appStore.density }}
        </span>
        <span
          v-if="health?.timestamp"
          class="px-2.5 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent-ink)]"
        >
          {{ formatDisplayDate(health.timestamp, 'HH:mm:ss') }} UTC
        </span>
      </div>
    </section>

    <section aria-labelledby="explore-heading" class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 id="explore-heading" class="font-display font-semibold text-xl sm:text-2xl tracking-[-0.025em] text-[var(--ink-primary)]">
          Inside the template
        </h2>

        <SlidingTabs
          v-model="activeView"
          :options="viewTabs"
          label="Template overview sections"
          class="w-full sm:w-auto"
          full-width
        />
      </div>

      <Transition name="panel-fade" mode="out-in">
        <div
          v-if="activeView === 'stack'"
          key="stack"
          v-auto-animate
          class="divide-y divide-[var(--surface-rule)]"
        >
          <div
            v-for="row in stackRows"
            :key="row.area"
            class="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-2 md:gap-8"
            :class="appStore.isCompact ? 'py-3.5' : 'py-5'"
          >
            <div class="space-y-1">
              <h3 class="text-sm font-semibold text-[var(--ink-primary)]">
                {{ row.area }}
              </h3>
            </div>
            <div class="space-y-1.5 min-w-0">
              <p class="text-sm leading-relaxed text-[var(--ink-muted)]">
                {{ row.detail }}
              </p>
              <p class="font-mono-tabular text-xs text-[var(--accent-ink)] break-words">
                {{ row.packages }}
              </p>
            </div>
          </div>
        </div>

        <div
          v-else-if="activeView === 'agent'"
          key="agent"
          class="space-y-2.5"
        >
          <a
            v-for="item in agentRoutes"
            :key="item.path"
            :href="item.path"
            target="_blank"
            rel="noopener noreferrer"
            class="group flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 rounded-xl bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] transition-colors"
            :class="appStore.isCompact ? 'px-4 py-3' : 'px-5 py-4'"
          >
            <div class="space-y-0.5 min-w-0">
              <p class="font-mono-tabular text-sm font-medium text-[var(--ink-primary)]">
                {{ item.path }}
              </p>
              <p class="text-xs sm:text-sm text-[var(--ink-muted)]">
                {{ item.purpose }}
              </p>
            </div>
            <UIcon
              name="i-ci-arrow-up-right-md"
              class="size-4 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform hidden sm:block"
              aria-hidden="true"
            />
          </a>
        </div>

        <ol
          v-else
          key="start"
          class="space-y-2.5"
        >
          <li
            v-for="step in quickStartSteps"
            :key="step.command"
            class="rounded-xl bg-[var(--surface-subtle)] flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5"
            :class="appStore.isCompact ? 'px-4 py-3' : 'px-5 py-4'"
          >
            <button
              type="button"
              class="inline-flex items-center gap-2 font-mono-tabular text-xs sm:text-sm font-medium px-2.5 py-1.5 rounded-md bg-[var(--surface-card)] text-[var(--accent-ink)] hover:bg-[var(--accent-soft)] transition-colors w-fit shrink-0 cursor-pointer active:scale-[0.97]"
              :aria-label="`Copy command ${step.command}`"
              @click="handleCopyCommand(step.command)"
            >
              <span>{{ step.command }}</span>
              <UIcon
                :name="copied && copiedText === step.command ? 'i-ci-check' : 'i-ci-copy'"
                class="size-3.5 shrink-0"
                aria-hidden="true"
              />
            </button>
            <p class="text-sm leading-relaxed text-[var(--ink-muted)]">
              {{ step.note }}
            </p>
          </li>
        </ol>
      </Transition>
    </section>
  </UContainer>
</template>
