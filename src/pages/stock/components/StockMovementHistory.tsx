import { useEffect, useState } from 'react'
import { apiErrorMessage } from '../../../helpers/api-error-message'
import { StockItem, StockMovement, stockUnits } from '../../../models/types/Stock'
import Button from '../../../ui/Button'
import { stockApi } from '../stock-api'
import { formatStockQuantity, stockInputClassName } from '../stock-helpers'
import { StockPagination } from './StockPagination'

const movementLabels: Record<StockMovement['type'], string> = {
  entry: 'Entrada', loss: 'Perda', adjustment: 'Ajuste', sale: 'Venda', reversal: 'Devolução',
}
const PAGE_SIZE = 10

type StockMovementHistoryProps = {
  item: StockItem
  revision: number
}

export function StockMovementHistory({ item, revision }: StockMovementHistoryProps) {
  const [adminId, setAdminId] = useState('')
  const [offset, setOffset] = useState(0)
  const [total, setTotal] = useState(0)
  const [movements, setMovements] = useState<StockMovement[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)
  const [loadedRevision, setLoadedRevision] = useState(revision)
  // A new movement returns the history to its first page, preserving the filter.
  if (loadedRevision !== revision) {
    setLoadedRevision(revision)
    setOffset(0)
  }

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')
    const timer = setTimeout(async () => {
      try {
        const page = await stockApi.listMovements({
          stockItemId: item.id, adminId: adminId || undefined, offset, limit: PAGE_SIZE,
        }, controller.signal)
        if (controller.signal.aborted) return
        setMovements(page.data)
        setTotal(page.pagination.total)
      } catch (error) {
        if (!controller.signal.aborted) setError(apiErrorMessage(error, 'Não foi possível carregar o histórico.'))
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }, 200)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [item.id, adminId, offset, revision, retry])

  return (
    <section aria-label="Histórico de movimentações" className="mt-7 border-t border-zinc-700 pt-5">
      <h3 className="text-lg font-medium">Histórico</h3>
      <label className="mt-3 block text-sm text-zinc-400">
        Filtrar por ID do administrador (opcional)
        <input
          className={stockInputClassName}
          inputMode="numeric"
          value={adminId}
          onChange={(event) => {
            setAdminId(event.target.value.replace(/\D/g, ''))
            setOffset(0)
          }}
        />
      </label>
      {loading ? (
        <p role="status" className="py-5 text-zinc-400">Carregando histórico...</p>
      ) : error ? (
        <div role="alert" className="py-5 text-red-400">
          <p>{error}</p>
          <Button type="button" onClick={() => setRetry((value) => value + 1)}>Tentar novamente</Button>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {!movements.length && <p className="text-zinc-400">Nenhuma movimentação encontrada para este filtro.</p>}
          {movements.map((movement) => (
            <article key={movement.id} className="rounded-xl border border-zinc-700 p-3 text-sm">
              <div className="flex justify-between gap-3">
                <strong>{movementLabels[movement.type]}</strong>
                <span className={movement.quantity > 0 ? 'text-emerald-300' : 'text-amber-300'}>
                  {movement.quantity > 0 ? '+' : ''}{formatStockQuantity(movement.quantity)} {stockUnits[item.unit]}
                </span>
              </div>
              <p className="mt-1 break-words">
                {movement.reason}{movement.orderId ? ' · Pedido #' + movement.orderId : ''}
              </p>
              <p className="mt-2 text-xs text-zinc-400">
                {new Date(movement.createdAt).toLocaleString('pt-BR')} · Administrador: {movement.adminName || '#' + movement.adminId}
              </p>
            </article>
          ))}
          <StockPagination offset={offset} limit={PAGE_SIZE} total={total} onChange={setOffset} />
        </div>
      )}
    </section>
  )
}
