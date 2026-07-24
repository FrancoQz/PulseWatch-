import { useState } from 'react'
import { createService } from './api'

interface Props {
  onAdded: () => void
}

export default function AddService({ onAdded }: Props) {
  const [name, setName] = useState('')
  const [url, setUrl] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function submit() {
    setError(null)
    setBusy(true)
    try {
      await createService(name.trim(), url.trim())
      setName('')
      setUrl('')
      onAdded() // dispara un refresco de la lista en el padre
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo agregar')
    } finally {
      setBusy(false)
    }
  }

  const ready = name.trim() !== '' && url.trim() !== '' && !busy

  return (
    <section className="composer">
      <div className="fields">
        <input
          className="field"
          placeholder="Nombre (ej. Mi API)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && ready && submit()}
          disabled={busy}
        />
        <input
          className="field"
          placeholder="https://..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && ready && submit()}
          disabled={busy}
        />
        <button className="add" onClick={submit} disabled={!ready}>
          {busy ? 'Agregando…' : 'Monitorear'}
        </button>
      </div>

      {error && <p className="composer-error">{error}</p>}
    </section>
  )
}