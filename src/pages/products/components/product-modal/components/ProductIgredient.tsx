import { Trash2 } from "lucide-react"
import { Ingredient } from "../../../../../models/types/Ingredient"

type ProductIngredientProps = {
	ingredient: Ingredient
	onRemoveIngredient: () => void
}

export function ProductIngredient({ ingredient, onRemoveIngredient }: ProductIngredientProps) {
	return (
		<div className="rounded-3xl border border-[#23252b] bg-[#181a1f] overflow-hidden">
			<div className="p-5">
				<div className="flex items-center justify-between gap-4">
					<div className="flex-1 flex items-center h-12 rounded-xl border border-[#23252b] bg-[#111214] px-4 outline-none text-white">{ingredient.name}</div>
					<button
						className="cursor-pointer h-12 w-20 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20 transition flex items-center justify-center"
						onClick={() => onRemoveIngredient()}
					>
						<Trash2 size={16} />
					</button>
				</div>
			</div>
		</div>
	)
}