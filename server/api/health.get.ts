import type { HealthResponse } from '#shared/types/api'

export default defineEventHandler((event): HealthResponse => {
  const log = useLogger(event)
  const config = useRuntimeConfig(event)
  const isWorkers = Boolean(
    event.context.cloudflare
    || globalThis.navigator?.userAgent === 'Cloudflare-Workers',
  )

  const payload: HealthResponse = {
    status: 'ok',
    service: 'nuxt-agentic-starter',
    environment: config.public.appEnv,
    runtime: isWorkers ? 'cloudflare-workers' : 'node',
    timestamp: new Date().toISOString(),
  }

  log.set({
    health: {
      status: payload.status,
      runtime: payload.runtime,
      environment: payload.environment,
    },
  })

  return payload
})
