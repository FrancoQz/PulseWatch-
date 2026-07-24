import type { Check } from './types'

interface Props {
  checks: Check[]
  slots?: number
}

function describe(c: Check): string {
  const hora = new Date(c.checked_at).toLocaleTimeString('es-AR')
  if (!c.is_up) return `${hora} — sin respuesta${c.error ? `: ${c.error}` : ''}`
  return `${hora} — ${c.status_code} en ${c.latency_ms}ms`
}

export default function PulseStrip({ checks, slots = 40 }: Props) {
  // La API devuelve del más nuevo al más viejo. Lo damos vuelta para
  // que el tiempo avance de izquierda a derecha, como se lee.
  const recent = checks.slice(0, slots).reverse()
  const missing = slots - recent.length

  const caidos = recent.filter((c) => !c.is_up).length

  return (
    <div
      className="pulse"
      role="img"
      aria-label={
        recent.length === 0
          ? 'Sin chequeos todavía'
          : `Últimos ${recent.length} chequeos, ${caidos} fallidos`
      }
    >
      {/* Huecos a la izquierda cuando todavía no hay historial suficiente */}
      {Array.from({ length: Math.max(missing, 0) }, (_, i) => (
        <span key={`hueco-${i}`} className="tick" data-state="empty" />
      ))}

      {recent.map((c) => (
        <span
          key={c.checked_at}
          className="tick"
          data-state={c.is_up ? 'up' : 'down'}
          title={describe(c)}
        />
      ))}
    </div>
  )
}