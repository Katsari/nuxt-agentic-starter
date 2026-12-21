export interface HealthResponse {
  status: 'ok'
  service: string
  environment: string
  runtime: 'cloudflare-workers' | 'node'
  timestamp: string
}

export interface ApiErrorPayload {
  statusCode: number
  statusMessage?: string
  message: string
  data?: unknown
}
