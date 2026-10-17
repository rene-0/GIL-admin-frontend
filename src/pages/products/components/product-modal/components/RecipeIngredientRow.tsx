import { RecipeIngredient } from '../../../../../models/types/Product'
import { StockItem, stockUnits } from '../../../../../models/types/Stock'
import Button from '../../../../../ui/Button'
import { StockItemSelect } from '../../../../stock/components/StockItemSelect'
import { RecipeNumberField } from './RecipeNumberField'

type RecipeIngredientRowProps = {
  ingredient: RecipeIngredient
  name: string
  stockItems: StockItem[]
  onChange: (values: Partial<RecipeIngredient>) => void
  onRemove: () => void
}

export function RecipeIngredientRow({ ingredient, name, stockItems, onChange, onRemove }: RecipeIngredientRowProps) {
  const stockItem = stockItems.find((item) => item.id === ingredient.stockItemId)
  const step = stockItem?.unit === 'unit' ? 1 : 0.001
  const unit = stockItem ? stockUnits[stockItem.unit] : 'unidade base'
  const optional = ingredient.quantity === 0

  function changeQuantity(quantity: number) {
    onChange({
      quantity,
      ...(quantity === 0
        ? {
            canAdd: true,
            canRemove: false,
            removalDiscount: 0,
            additionalQuantity: ingredient.additionalQuantity > 0 ? ingredient.additionalQuantity : step,
          }
        : {}),
    })
  }

  return (
    <section aria-label={'Receita: ' + name} className="space-y-4 rounded-2xl border border-zinc-700 bg-[#181a1f] p-4">
      <header className="flex items-center justify-between gap-3">
        <h4 className="min-w-0 wrap-break-word font-medium">{name}</h4>
        <Button type="button" color="rose" onClick={onRemove}>
          Excluir da receita
        </Button>
      </header>
      <StockItemSelect items={stockItems} value={ingredient.stockItemId} onChange={(stockItemId) => onChange({ stockItemId })} />
      <RecipeNumberField label={'Quantidade padrão (' + unit + ')'} value={ingredient.quantity} step={step} onChange={changeQuantity} />
      {optional && <p className="text-sm text-zinc-400">Ingrediente opcional: consumido apenas quando adicionado ao pedido.</p>}
      <div className="flex flex-wrap gap-4 text-sm">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={ingredient.canAdd}
            disabled={optional}
            onChange={(event) =>
              onChange({
                canAdd: event.target.checked,
                additionalQuantity: event.target.checked ? step : 0,
                additionalPrice: 0,
              })
            }
          />
          Permitir adicional
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={ingredient.canRemove}
            disabled={optional}
            onChange={(event) =>
              onChange({
                canRemove: event.target.checked,
                ...(!event.target.checked ? { removalDiscount: 0 } : {}),
              })
            }
          />
          Permitir remoção
        </label>
      </div>
      {ingredient.canAdd && (
        <div className="grid gap-4 sm:grid-cols-2">
          <RecipeNumberField
            label={'Quantidade por adicional (' + unit + ')'}
            value={ingredient.additionalQuantity}
            step={step}
            min={step}
            onChange={(additionalQuantity) => onChange({ additionalQuantity })}
          />
          <RecipeNumberField
            label="Preço por adicional (R$)"
            value={ingredient.additionalPrice}
            step={0.01}
            onChange={(additionalPrice) => onChange({ additionalPrice })}
          />
        </div>
      )}
      {ingredient.canRemove && (
        <RecipeNumberField
          label="Desconto ao remover (R$)"
          value={ingredient.removalDiscount}
          step={0.01}
          onChange={(removalDiscount) => onChange({ removalDiscount })}
        />
      )}
    </section>
  )
}
