import { registerEndpoint } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import type { HealthResponse } from '../../shared/types/api'

registerEndpoint('/api/health', (): HealthResponse => ({
  status: 'ok',
  service: 'nuxt-agentic-starter',
  environment: 'test',
  runtime: 'cloudflare-workers',
  timestamp: '2026-12-21T19:00:00.000Z',
}))

describe('GET /api/health', () => {
  it('returns a typed ok health payload', async () => {
    const res = await $fetch<HealthResponse>('/api/health')

    expect(res.status).toBe('ok')
    expect(res.service).toBe('nuxt-agentic-starter')
    expect(res.runtime).toBe('cloudflare-workers')
    expect(res.timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T/)
  })
})
