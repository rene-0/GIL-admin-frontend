import { Trash2 } from "lucide-react"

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
	removeProduct: (productId: string) => void
	toggleIngredient: (productId: string, ingredientId: string) => void
	changeQuantity: (productId: string, quantity: number) => void
}

export function OrderProduct({
	product,
	removeProduct,
	toggleIngredient,
	changeQuantity,
}: OrderProductProps) {
	return (
		<div className="rounded-3xl border border-[#23252b] bg-[#181a1f] overflow-hidden">
			<div className="p-5">
				<div className="grid grid-cols-[1fr_100px_120px_44px] gap-4">
					<input
						type="text"
						defaultValue={product.name}
						className="h-12 rounded-xl border border-[#23252b] bg-[#111214] px-4 outline-none text-white"
					/>
					<input
						type="number"
						defaultValue={product.quantity}
						className="h-12 rounded-xl border border-[#23252b] bg-[#111214] px-4 outline-none text-white"
						onChange={(event) => changeQuantity(product.id, Number(event.currentTarget.value))}
					/>
					<div className="flex items-center h-12 rounded-xl font-bold px-4 outline-none text-white">{product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</div>
					<button
						className="cursor-pointer h-12 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20 transition flex items-center justify-center"
						onClick={() => removeProduct(product.id)}
					>
						<Trash2 size={16} />
					</button>
				</div>
			</div>
			{!!product.ingredients?.length && (
				<div className="border-t border-[#23252b] bg-[#14161b] p-5">
					<div className="mb-4">
						<h4 className="text-sm font-medium text-white">
							Ingredientes
						</h4>
						<p className="text-xs text-zinc-500 mt-1">
							Clique para remover ingredientes
						</p>
					</div>
					<div className="flex flex-wrap gap-3">
						{product.ingredients.map((ingredient) => {
							return (
								<button
									key={ingredient.id}
									className={`cursor-pointer h-10 px-4 rounded-xl border transition text-sm flex items-center gap-2 ${ingredient.removed ? `bg-red-500/10 border-red-500/20 text-red-300 line-through opacity-70` : `bg-[#1b1d23] border-[#2b2f38] text-white hover:bg-[#22252d]`}`}
									onClick={() => toggleIngredient(product.id, ingredient.id)}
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