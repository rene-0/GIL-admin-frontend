import { FormEvent, useRef, useState } from 'react'
import { apiErrorMessage } from '../../../helpers/api-error-message'
import { StockItem } from '../../../models/types/Stock'
import Button from '../../../ui/Button'
import { stockApi } from '../stock-api'
import { stockInputClassName } from '../stock-helpers'
import { StockDialog } from './StockDialog'

type NewStockItemProps = {
  onClose: () => void
  onSave: () => void
}

export function NewStockItem({ onClose, onSave }: NewStockItemProps) {
  const [name, setName] = useState('')
  const [unit, setUnit] = useState<StockItem['unit']>('unit')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const submitting = useRef(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current) {
      return
    }
    if (!name.trim()) {
      setError('Informe o nome do item de estoque.')
      return
    }
    submitting.current = true
    setSaving(true)
    setError('')
    try {
      await stockApi.createItem({ name: name.trim(), unit })
      onSave()
    } catch (error) {
      setError(apiErrorMessage(error, 'Não foi possível cadastrar o item.'))
    } finally {
      submitting.current = false
      setSaving(false)
    }
  }

  return (
    <StockDialog title="Cadastrar item de estoque" onClose={onClose} busy={saving}>
      <form onSubmit={handleSubmit}>
        <fieldset disabled={saving} className="space-y-5">
          <label className="block text-sm text-zinc-400">
            Nome
            <input autoFocus required maxLength={200} value={name} onChange={(event) => setName(event.target.value)} className={stockInputClassName} />
          </label>
          <label className="block text-sm text-zinc-400">
            Unidade base
            <select className={stockInputClassName} value={unit} onChange={(event) => setUnit(event.target.value as StockItem['unit'])}>
              <option value="unit">Unidade</option>
              <option value="g">Grama</option>
              <option value="ml">Mililitro</option>
            </select>
          </label>
          <p className="text-sm text-zinc-400">
            O saldo começa em zero. Registre uma entrada para informar compras ou saldo inicial. Para um item em gramas, 1 kg equivale a 1.000 g.
          </p>
          {error && (
            <p role="alert" className="text-sm text-red-400">
              {error}
            </p>
          )}
          <div className="flex justify-end gap-3">
            <Button type="button" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" color="emerald" disabled={saving}>
              {saving ? 'Salvando...' : 'Cadastrar'}
            </Button>
          </div>
        </fieldset>
      </form>
    </StockDialog>
  )
}
