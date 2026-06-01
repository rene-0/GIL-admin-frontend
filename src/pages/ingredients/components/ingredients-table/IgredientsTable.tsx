import { Ingredient } from "../../../../models/types/Ingredient"

type IngredientsTableProps = {
	ingredients: Ingredient[]
	handleEditIngredient: (ingredient: Ingredient) => void
}

export function IngredientsTable({ ingredients, handleEditIngredient }: IngredientsTableProps) {
	return (
		<div className="bg-[#181a1f] border border-[#23252b] rounded-2xl overflow-hidden">
			<table className="w-full">
				<thead className="border-b border-[#23252b]">
					<tr className="text-left text-sm text-zinc-500">
						<th className="px-6 py-4 font-medium">ID</th>
						<th className="px-6 py-4 font-medium">Nome</th>
					</tr>
				</thead>
				<tbody>
					{ingredients.map((ingredient, index) => (
						<tr
							key={`${ingredient.id}-${index}`}
							className="border-b border-[#23252b] hover:bg-[#1d2026] transition cursor-pointer"
							onDoubleClick={() => handleEditIngredient(ingredient)}
						>
							<td className="px-6 py-2 text-sm">{ingredient.id}</td>
							<td className="px-6 py-2 text-sm">{ingredient.name}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}