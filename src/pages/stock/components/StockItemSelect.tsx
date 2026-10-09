import { useId } from 'react'
import { StockItem, stockUnits } from '../../../models/types/Stock'
import { stockInputClassName } from '../stock-helpers'

type StockItemSelectProps = {
  value: string
  items: StockItem[]
  onChange: (id: string) => void
  unitsOnly?: boolean
  disabled?: boolean
}

export function StockItemSelect({ value, items, onChange, unitsOnly = false, disabled = false }: StockItemSelectProps) {
  const id = useId()
  const options = items.filter((item) => !unitsOnly || item.unit === 'unit')
  const unavailable = !!value && !options.some((item) => item.id === value)

  return (
    <div>
      <label htmlFor={id} className="block text-sm text-zinc-400">Item de estoque</label>
      <select
        id={id}
        required
        disabled={disabled}
        aria-invalid={unavailable || undefined}
        aria-describedby={unavailable || !options.length ? id + '-help' : undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={stockInputClassName}
      >
        <option value="">Selecione o item de estoque</option>
        {unavailable && <option value={value} disabled>Item indisponível — selecione outro</option>}
        {options.map((item) => (
          <option key={item.id} value={item.id}>{item.name} ({stockUnits[item.unit]})</option>
        ))}
      </select>
      {unavailable ? (
        <p id={id + '-help'} role="alert" className="mt-2 text-sm text-amber-300">Selecione um item de estoque disponível.</p>
      ) : !options.length && !disabled ? (
        <p id={id + '-help'} className="mt-2 text-sm text-zinc-400">
          {unitsOnly ? 'Cadastre um item de estoque com unidade base “Unidade”.' : 'Cadastre os insumos na página Estoque.'}
        </p>
      ) : null}
    </div>
  )
}
