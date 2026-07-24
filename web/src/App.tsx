import { useCallback, useEffect, useState } from 'react'
import { listChecks, listServices } from './api'
import ServiceRow from './ServiceRow'
import type { Check, ServiceStatus } from './types'
import './styles.css'

const REFRESH_MS = 15_000

export default function App() {
  const [services, setServices] = useState<ServiceStatus[]>([])
  const [history, setHistory] = useState<Record<number, Check[]>>({})
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null)

  const load = useCallback(async () => {
    try {
      const data = await listServices()
      setServices(data)

      // Pedimos el historial de todos los servicios en paralelo.
      // Si uno falla, lo dejamos vacío en vez de tumbar toda la carga.
      const entries = await Promise.all(
        data.map(async (s) => {
          try {
            return [s.id, await listChecks(s.id, 24, 40)] as const
          } catch {
            return [s.id, [] as Check[]] as const
          }
        }),
      )
      setHistory(Object.fromEntries(entries))

      setUpdatedAt(new Date())
      setError(null)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No pude alcanzar la API')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
    const id = setInterval(load, REFRESH_MS)
    return () => clearInterval(id)
  }, [load])

  const monitored = services.length
  const up = services.filter((s) => s.is_up === true).length
  const down = services.filter((s) => s.is_up === false).length

  return (
    <div className="shell">
      <header className="masthead">
        <h1 className="wordmark">
          Pulse<span>Watch</span>
        </h1>
        <p className="meta">
          {updatedAt
            ? `actualizado ${updatedAt.toLocaleTimeString('es-AR')}`
            : 'conectando…'}
        </p>
      </header>

      <dl className="tally">
        <div>
          <dt>monitoreados</dt>
          <dd>{monitored}</dd>
        </div>
        <div>
          <dt>en línea</dt>
          <dd>{up}</dd>
        </div>
        <div>
          <dt>caídos</dt>
          <dd>{down}</dd>
        </div>
      </dl>

      {error && (
        <p className="notice" data-kind="error">
          {error}. Verificá que la API esté corriendo en el puerto 8080.
        </p>
      )}

      {!error && loading && <p className="notice">Cargando servicios…</p>}

      {!error && !loading && services.length === 0 && (
        <p className="notice">
          Todavía no hay servicios cargados. Agregá uno con POST /api/services.
        </p>
      )}

      <div className="roster">
        {services.map((s) => (
          <ServiceRow key={s.id} service={s} checks={history[s.id] ?? []} />
        ))}
      </div>
    </div>
  )
}