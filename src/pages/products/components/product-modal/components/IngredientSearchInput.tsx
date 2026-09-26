import { Beef, Loader2, Search } from "lucide-react"
import { useEffect, useState } from "react"
import { AxiosHttpClient } from "../../../../../helpers/axios-http-client"
import { Ingredient } from "../../../../../models/types/Ingredient"
import { PaginatedResponse } from "../../../../../models/types/PaginatedResponse"

type IngredientSearchInputProps = {
	onSelect: (product: Ingredient) => void
}

export function IngredientSearchInput({ onSelect }: IngredientSearchInputProps) {
	const [search, setSearch] = useState("")
	const [loading, setLoading] = useState(false)
	const [ingredients, setIngredients] = useState<Ingredient[]>([])

	useEffect(() => {
		const fetchIngredients = async () => {
			try {
				setLoading(true)
				const ingredients = await AxiosHttpClient.request<PaginatedResponse<Ingredient[]>>({
					url: '/ingredients',
					params: { ...(search ? { name: search } : {}) }
				})
				setIngredients(ingredients.data)
				setLoading(false)
			} catch (error) {
				console.log('Error', error)
				setIngredients([])
			}
		}
		fetchIngredients()
	}, [search])

	return (
		<div className="relative">
			<div className="h-12 rounded-xl border border-[#23252b] bg-[#111214] px-4 flex items-center gap-3">
				<Search size={18} className="text-zinc-500" />
				<input
					type="text"
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					placeholder="Buscar ingrediente..."
					className="min-w-0 w-full flex-1 bg-transparent outline-none text-white placeholder:text-zinc-600"
				/>
				{loading && (
					<Loader2
						size={16}
						className="animate-spin text-zinc-500"
					/>
				)}
			</div>
			{!!ingredients.length && search && (
				<div className="absolute z-30 w-full mt-2 rounded-2xl border border-[#23252b] bg-[#181a1f] overflow-hidden shadow-2xl max-h-[min(350px,45dvh)] overflow-y-auto">
					{ingredients.map((ingredient) => (
						<button
							key={ingredient.id}
							onClick={() => {
								onSelect(ingredient)
								setSearch("")
							}}
							className="cursor-pointer w-full px-4 py-4 border-b border-[#23252b] last:border-none hover:bg-[#20232a] transition text-left"
						>
							<div className="flex flex-wrap items-center justify-between gap-4">
								<div className="flex min-w-0 items-center gap-3">
									<div className="shrink-0 w-10 h-10 rounded-xl bg-[#111214] border border-[#2b2f38] flex items-center justify-center text-zinc-400">
										<Beef size={16} />
									</div>
									<div>
										<p className="text-sm font-medium text-zinc-400">{ingredient.name}</p>
									</div>
								</div>
								<div className="shrink-0 text-right">
									<p className="text-xs text-zinc-500 mt-1">Adicionar</p>
								</div>
							</div>
						</button>
					))}
				</div>
			)}
		</div>
	)
}
