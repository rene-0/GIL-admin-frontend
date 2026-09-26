import { Trash2 } from 'lucide-react'

type Ingredient = {
  id: string
  name: string
  removed?: boolean
}

type Product = {
  id: string
  name: string
  quantity: number
  price: number
  ingredients?: Ingredient[]
}

type OrderProductProps = {
  product: Product
  removeProduct: () => void
  toggleIngredient: (ingredientId: string) => void
  changeQuantity: (quantity: number) => void
}

export function OrderProduct({ product, removeProduct, toggleIngredient, changeQuantity }: OrderProductProps) {
  return (
    <div className="@container rounded-3xl border border-[#23252b] bg-[#181a1f] overflow-hidden">
      <div className="p-3 @min-[34rem]:p-5">
        <div className="grid grid-cols-[minmax(0,1fr)_70px_44px] gap-2 @min-[34rem]:grid-cols-[minmax(0,1fr)_100px_120px_44px] @min-[34rem]:gap-4">
          <div className="flex min-w-0 items-center min-h-12 wrap-break-word py-2 rounded-xl border border-[#23252b] bg-[#111214] px-2 outline-none text-white @min-[34rem]:px-4">
            {product.name}
          </div>
          <input
            type="number"
            aria-label={`Quantidade de ${product.name}`}
            value={product.quantity}
            className="h-12 min-w-0 rounded-xl border border-[#23252b] bg-[#111214] px-2 outline-none text-white @min-[34rem]:px-4"
            onChange={(event) => changeQuantity(Number(event.currentTarget.value))}
          />
          <div className="col-span-3 row-start-2 flex items-center h-8 rounded-xl font-bold text-white @min-[34rem]:col-span-1 @min-[34rem]:row-start-auto @min-[34rem]:h-12 @min-[34rem]:px-4">
            {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </div>
          <button
            className="cursor-pointer h-12 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20 transition flex items-center justify-center"
            aria-label={`Remover ${product.name}`}
            onClick={() => removeProduct()}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      {!!product.ingredients?.length && (
        <div className="border-t border-[#23252b] bg-[#14161b] p-5">
          <div className="mb-4">
            <h4 className="text-sm font-medium text-white">Ingredientes</h4>
            <p className="text-xs text-zinc-500 mt-1">Clique para remover ingredientes</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {product.ingredients.map((ingredient) => {
              return (
                <button
                  key={ingredient.id}
                  className={`max-w-full cursor-pointer min-h-10 wrap-break-word px-3 py-2 rounded-xl border transition text-sm flex items-center gap-2 ${ingredient.removed ? `bg-red-500/10 border-red-500/20 text-red-300 line-through opacity-70` : `bg-[#1b1d23] border-[#2b2f38] text-white hover:bg-[#22252d]`}`}
                  onClick={() => toggleIngredient(ingredient.id)}
                >
                  {ingredient.name}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
