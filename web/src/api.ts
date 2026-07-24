import type { Check, ServiceStatus } from './types'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })

  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null
    throw new Error(body?.error ?? `La API respondió ${res.status}`)
  }

  return (await res.json()) as T
}

export function listServices(): Promise<ServiceStatus[]> {
  return request<ServiceStatus[]>('/services')
}

export function listChecks(id: number, hours = 24, limit = 100): Promise<Check[]> {
  return request<Check[]>(`/services/${id}/checks?hours=${hours}&limit=${limit}`)
}

export function createService(name: string, url: string): Promise<ServiceStatus> {
  return request<ServiceStatus>('/services', {
    method: 'POST',
    body: JSON.stringify({ name, url }),
  })
}