export interface ServiceStatus {
  id: number
  name: string
  url: string
  last_checked_at: string | null
  last_status_code: number | null
  last_latency_ms: number | null
  is_up: boolean | null
  uptime_24h: number
  checks_24h: number
}

export interface Check {
  checked_at: string
  status_code: number
  latency_ms: number
  is_up: boolean
  error?: string
}