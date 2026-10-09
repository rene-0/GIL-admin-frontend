import { useState } from 'react'
import { StockItem, stockUnits } from '../../models/types/Stock'
import Button from '../../ui/Button'
import { NewStockItem } from './components/NewStockItem'
import { StockMovements } from './components/StockMovements'
import { formatStockQuantity, stockInputClassName } from './stock-helpers'
import { useStockItems } from './hooks/use-stock-items'
import { StockPagination } from './components/StockPagination'

export function StockPage() {
  const { items, search, changeSearch, offset, setOffset, total, limit, loading, error, refresh } = useStockItems()
  const [creating, setCreating] = useState(false)
  const [selected, setSelected] = useState<StockItem | null>(null)

  return (
    <main className="min-w-0 flex-1 overflow-y-auto rounded-3xl border border-[#23252b] bg-[#111214] p-4 sm:p-6">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Estoque</h1>
          <p className="mt-1 text-sm text-zinc-400">Insumos, mercadorias e histórico de movimentações.</p>
        </div>
        <Button color="emerald" onClick={() => setCreating(true)}>
          Cadastrar item
        </Button>
      </header>
      <label className="block max-w-md text-sm text-zinc-400">
        Buscar item
        <input
          className={stockInputClassName}
          value={search}
          onChange={(event) => {
            changeSearch(event.target.value)
          }}
          placeholder="Nome do insumo ou mercadoria"
        />
      </label>
      {loading && (
        <p role="status" className="mt-4 text-zinc-400">
          Carregando estoque...
        </p>
      )}
      {error && (
        <div role="alert" className="mt-4 text-red-400">
          {error} <Button onClick={() => refresh()}>Tentar novamente</Button>
        </div>
      )}
      {!error && !loading && (
        <div className="mt-6 space-y-3">
          {!items.length && (
            <p className="rounded-2xl border border-dashed border-zinc-700 p-8 text-center text-zinc-400">
              {search.trim() ? 'Nenhum item corresponde à busca.' : 'Cadastre um item e registre uma entrada para começar.'}
            </p>
          )}
          {items.map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#23252b] bg-[#181a1f] p-4">
              <div className="min-w-0">
                <h2 className="wrap-break-word font-medium">{item.name}</h2>
                <p className={item.balance === 0 ? 'text-sm text-amber-300' : 'text-sm text-zinc-400'}>
                  {item.balance === 0 ? 'Sem saldo' : 'Disponível'}: {formatStockQuantity(item.balance)} {stockUnits[item.unit]}
                </p>
              </div>
              <Button color="sky" onClick={() => setSelected(item)}>
                Movimentar / histórico
              </Button>
            </div>
          ))}
          <StockPagination offset={offset} limit={limit} total={total} onChange={setOffset} />
        </div>
      )}
      {creating && (
        <NewStockItem
          onClose={() => setCreating(false)}
          onSave={() => {
            setCreating(false)
            refresh(true)
          }}
        />
      )}
      {selected && <StockMovements key={selected.id} item={selected} onClose={() => setSelected(null)} onSave={() => refresh()} />}
    </main>
  )
}
