import { Ingredient } from "../../../../models/types/Ingredient"
import "../../../../ui/css/responsive-table.css"

type IngredientsTableProps = {
	ingredients: Ingredient[]
	handleEditIngredient: (ingredient: Ingredient) => void
}

export function IngredientsTable({ ingredients, handleEditIngredient }: IngredientsTableProps) {
	return (
		<div className="table-region min-w-0 max-w-full overflow-x-auto rounded-2xl border border-[#23252b] bg-[#181a1f]">
			<table className="responsive-table w-full">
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
							<td data-label="ID" className="px-6 py-2 text-sm">{ingredient.id}</td>
							<td data-label="Nome" className="px-6 py-2 text-sm"><button type="button" className="text-left font-medium text-sky-300 hover:underline" onClick={() => handleEditIngredient(ingredient)}>{ingredient.name}</button></td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}
