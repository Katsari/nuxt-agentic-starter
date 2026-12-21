import { defineQueryOptions } from '@pinia/colada'
import type { HealthResponse } from '#shared/types/api'

export const healthQueryOptions = defineQueryOptions({
  key: ['api', 'health'],
  query: () => $fetch<HealthResponse>('/api/health'),
  staleTime: 30_000,
})
