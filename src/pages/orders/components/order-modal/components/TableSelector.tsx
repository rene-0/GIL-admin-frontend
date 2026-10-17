import { useEffect, useState } from 'react'
import { AxiosHttpClient } from '../../../../../helpers/axios-http-client'
import { EstablishmentTable } from '../../../../../models/types/EstablishmentTable'

type TableSelectorProps = {
  value: string | null
  onChange: (id: string | null) => void
  currentTable?: { id: string; name: string } | null
}

export function TableSelector({ value, onChange, currentTable }: TableSelectorProps) {
  const [tables, setTables] = useState<EstablishmentTable[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    AxiosHttpClient.request<EstablishmentTable[]>({ method: 'GET', url: '/tables' })
      .then(data => { if (!cancelled) setTables(data) })
      .catch(() => { if (!cancelled) setError(true) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [attempt])

  const available = tables.filter(table => table.active || table.id === currentTable?.id)
  const missingCurrent = currentTable && !available.some(table => table.id === currentTable.id)

  return (
    <div>
      <label htmlFor="order-table" className="mb-3 block text-sm text-zinc-400">Mesa (opcional)</label>
      <select id="order-table" value={value ?? ''} onChange={event => onChange(event.target.value || null)} disabled={loading || error} className="w-full rounded-xl border border-[#23252b] bg-[#111214] px-4 py-3 text-sm text-white disabled:opacity-50">
        <option value="">Sem mesa</option>
        {missingCurrent && <option value={currentTable.id}>{currentTable.name}</option>}
        {available.map(table => <option key={table.id} value={table.id}>{table.name}{table.active ? '' : ' (inativa — vínculo atual)'}</option>)}
      </select>
      {loading ? <p role="status" className="mt-2 text-xs text-zinc-400">Carregando mesas...</p> : error ? (
        <p role="alert" className="mt-2 text-xs text-amber-400">Não foi possível carregar as mesas. <button type="button" className="underline" onClick={() => { setError(false); setLoading(true); setAttempt(n => n + 1) }}>Tentar novamente</button></p>
      ) : available.length === 0 ? <p className="mt-2 text-xs text-zinc-400">Nenhuma mesa ativa. Cadastre mesas no menu Mesas ou continue sem mesa.</p> : null}
    </div>
  )
}
