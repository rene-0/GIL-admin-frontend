import { useState } from 'react'
import { StockItem, stockUnits } from '../../../models/types/Stock'
import { formatStockQuantity } from '../stock-helpers'
import { StockDialog } from './StockDialog'
import { StockMovementForm } from './StockMovementForm'
import { StockMovementHistory } from './StockMovementHistory'

type StockMovementsProps = {
  item: StockItem
  onClose: () => void
  onSave: () => void
}

export function StockMovements({ item, onClose, onSave }: StockMovementsProps) {
  const [currentItem, setCurrentItem] = useState(item)
  const [saving, setSaving] = useState(false)
  const [revision, setRevision] = useState(0)

  function handleSave(updatedItem: StockItem) {
    setCurrentItem(updatedItem)
    setRevision((value) => value + 1)
    onSave()
  }

  return (
    <StockDialog title={currentItem.name} onClose={onClose} busy={saving}>
      <p className="mb-5 text-zinc-400" aria-live="polite">
        Saldo: {formatStockQuantity(currentItem.balance)} {stockUnits[currentItem.unit]}
      </p>
      <StockMovementForm item={currentItem} onSave={handleSave} onSavingChange={setSaving} />
      <StockMovementHistory item={currentItem} revision={revision} />
    </StockDialog>
  )
}
