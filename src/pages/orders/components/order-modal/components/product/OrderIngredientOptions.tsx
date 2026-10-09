import { ModificationInput } from '../../../../../../models/types/OrderProduct'
import { RecipeIngredient } from '../../../../../../models/types/Product'

type OrderIngredientOptionsProps = {
  ingredient: RecipeIngredient
  name: string
  modification?: ModificationInput
  onChange: (type: 'add' | 'remove', quantity: number) => void
}

const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export function OrderIngredientOptions({ ingredient, name, modification, onChange }: OrderIngredientOptionsProps) {
  const removed = modification?.type === 'remove'

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#111214] p-3 text-sm">
      <span className={removed ? 'text-red-300 line-through' : ''}>
        {name}
        {ingredient.quantity === 0 ? ' (opcional)' : ''}
      </span>
      <div className="flex flex-wrap items-center gap-3">
        {ingredient.canRemove && (
          <label className="text-zinc-300">
            <input type="checkbox" checked={removed} onChange={(event) => onChange('remove', event.target.checked ? 1 : 0)} /> Remover
            {ingredient.removalDiscount > 0 ? ' (−' + money(ingredient.removalDiscount) + ')' : ''}
          </label>
        )}
        {ingredient.canAdd && (
          <label className="text-zinc-300">
            Extra (+{money(ingredient.additionalPrice)}){' '}
            <input
              type="number"
              min={0}
              max={1000}
              step={1}
              aria-label={'Porções extras de ' + name}
              disabled={removed}
              value={modification?.type === 'add' ? modification.quantity : 0}
              onChange={(event) => onChange('add', Number(event.target.value))}
              className="w-16 rounded-lg border border-zinc-700 bg-[#181a1f] p-2 disabled:opacity-40"
            />
          </label>
        )}
      </div>
    </div>
  )
}
