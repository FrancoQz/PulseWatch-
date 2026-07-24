import PulseStrip from './PulseStrip'
import type { Check, ServiceStatus } from './types'

interface Props {
  service: ServiceStatus
  checks: Check[]
}

function stateOf(isUp: boolean | null): 'up' | 'down' | 'unknown' {
  if (isUp === null) return 'unknown'
  return isUp ? 'up' : 'down'
}

export default function ServiceRow({ service, checks }: Props) {
  const state = stateOf(service.is_up)
  const hasData = service.checks_24h > 0

  const latency =
    service.is_up === true && service.last_latency_ms !== null
      ? `${service.last_latency_ms}ms`
      : state === 'down'
        ? 'sin respuesta'
        : '—'

  return (
    <article className="row">
      <span className="beacon" data-state={state} />

      <div className="identity">
        <h2>{service.name}</h2>
        <p>{service.url}</p>
      </div>

      <div className="readout">
        <div className="figure">
          <b>{latency}</b>
          <small>latencia</small>
        </div>

        <div className="figure">
          <b>{hasData ? `${service.uptime_24h}%` : '—'}</b>
          <small>uptime 24h</small>
        </div>

        <PulseStrip checks={checks} />
      </div>
    </article>
  )
}