import { FormEvent, useRef, useState } from 'react'
import { apiErrorMessage } from '../../../helpers/api-error-message'
import { StockItem, stockUnits } from '../../../models/types/Stock'
import Button from '../../../ui/Button'
import { AppToast } from '../../../ui/toast/Toast'
import { ManualMovementType, stockApi } from '../stock-api'
import { stockInputClassName } from '../stock-helpers'

type StockMovementFormProps = {
  item: StockItem
  onSave: (item: StockItem) => void
  onSavingChange: (saving: boolean) => void
}

export function StockMovementForm({ item, onSave, onSavingChange }: StockMovementFormProps) {
  const [type, setType] = useState<ManualMovementType>('entry')
  const [quantity, setQuantity] = useState('')
  const [reason, setReason] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const submitting = useRef(false)
  const step = item.unit === 'unit' ? 1 : 0.001

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current) return
    const value = Number(quantity)
    if (!quantity.trim() || !Number.isFinite(value) || value === 0 || (type !== 'adjustment' && value < 0)) {
      setError('Informe uma quantidade válida. Entradas e perdas devem ser maiores que zero.')
      return
    }
    if (!reason.trim()) {
      setError('Informe o motivo da movimentação.')
      return
    }
    submitting.current = true
    setSaving(true)
    onSavingChange(true)
    setError('')
    try {
      const result = await stockApi.createMovement({
        stockItemId: item.id,
        type,
        quantity: type === 'loss' ? -value : value,
        reason: reason.trim(),
      })
      setQuantity('')
      setReason('')
      onSave(result.stockItem)
      AppToast.success({ title: 'Estoque atualizado', description: 'Movimentação registrada com seu usuário.' })
    } catch (error) {
      setError(apiErrorMessage(error, 'Não foi possível registrar a movimentação. Tente novamente.'))
    } finally {
      submitting.current = false
      setSaving(false)
      onSavingChange(false)
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit} aria-busy={saving}>
      <fieldset disabled={saving} className="space-y-4">
        <legend className="mb-3 text-lg font-medium">Registrar movimentação</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm text-zinc-400">
            Movimentação
            <select className={stockInputClassName} value={type} onChange={(event) => {
              setType(event.target.value as ManualMovementType)
              setQuantity('')
              setError('')
            }}>
              <option value="entry">Entrada</option>
              <option value="loss">Perda</option>
              <option value="adjustment">Ajuste</option>
            </select>
          </label>
          <label className="text-sm text-zinc-400">
            Quantidade ({stockUnits[item.unit]})
            <input
              className={stockInputClassName}
              required
              type="number"
              min={type === 'adjustment' ? undefined : step}
              step={step}
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
            />
          </label>
        </div>
        {type === 'adjustment' && (
          <p className="text-sm text-amber-300">Informe a diferença: positivo acrescenta ao saldo; negativo desconta. Não informe o saldo final.</p>
        )}
        <label className="block text-sm text-zinc-400">
          Motivo
          <input className={stockInputClassName} required maxLength={500} value={reason}
            onChange={(event) => setReason(event.target.value)}
            placeholder="Ex.: compra, vencimento ou diferença na contagem" />
        </label>
        {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
        <Button type="submit" color="emerald" disabled={saving}>
          {saving ? 'Registrando...' : 'Registrar movimentação'}
        </Button>
      </fieldset>
    </form>
  )
}
