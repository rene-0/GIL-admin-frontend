import { Trash2 } from 'lucide-react'
import { draftProductError, draftUnitPrice, modificationIsAvailable, OrderDraftProduct } from '../../../../../../helpers/order-draft'
import { OrderIngredientOptions } from './OrderIngredientOptions'

type OrderProductProps = {
  product: OrderDraftProduct
  removeProduct: () => void
  changeQuantity: (quantity: number) => void
  changeModification: (ingredientId: string, type: 'add' | 'remove', quantity: number) => void
}

const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export function OrderProduct({ product, removeProduct, changeModification, changeQuantity }: OrderProductProps) {
  const unitPrice = draftUnitPrice(product)
  const error = draftProductError(product)
  const unavailable = product.modifications.filter((item) => !modificationIsAvailable(product, item))

  return (
    <div className="mb-4 rounded-3xl border border-[#23252b] bg-[#181a1f] p-4">
      <div className="flex flex-wrap items-center gap-3">
        <h4 className="min-w-0 flex-1 break-words font-medium">{product.name}</h4>
        <input
          type="number"
          min={1}
          max={10000}
          step={1}
          aria-label={'Quantidade de ' + product.name}
          value={product.quantity}
          className="h-12 w-20 rounded-xl border border-zinc-700 bg-[#111214] px-3"
          onChange={(event) => changeQuantity(Number(event.target.value))}
        />
        <button type="button" aria-label={'Remover ' + product.name} onClick={removeProduct} className="rounded-xl bg-red-500/10 p-3 text-red-400">
          <Trash2 size={18} />
        </button>
      </div>
      <p className="mt-3 text-sm text-zinc-300">
        {money(unitPrice)} por unidade · Subtotal {money(unitPrice * product.quantity)}
      </p>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-400">
          {error}
        </p>
      )}
      {unavailable.map((modification) => (
        <div key={modification.ingredientId} className="mt-2 text-sm text-amber-300">
          Esta personalização não está mais disponível na receita atual.{' '}
          <button type="button" className="underline" onClick={() => changeModification(modification.ingredientId, modification.type, 0)}>
            Remover personalização
          </button>
        </div>
      ))}
      {!!product.recipe.length && (
        <div className="mt-4 space-y-3 border-t border-zinc-700 pt-4">
          <p className="text-xs text-zinc-400">
            As escolhas abaixo se aplicam a cada unidade desta linha. Adicione outra linha para personalizações diferentes.
          </p>
          {product.recipe.map((ingredient) => (
            <OrderIngredientOptions
              key={ingredient.ingredientId}
              ingredient={ingredient}
              name={product.ingredients.find((item) => item.id === ingredient.ingredientId)?.name ?? 'Ingrediente'}
              modification={product.modifications.find((item) => item.ingredientId === ingredient.ingredientId)}
              onChange={(type, quantity) => changeModification(ingredient.ingredientId, type, quantity)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
