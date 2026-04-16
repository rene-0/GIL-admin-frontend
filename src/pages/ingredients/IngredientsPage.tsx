import { useCallback, useEffect, useState } from "react"
import { AxiosHttpClient } from "../../helpers/axios-http-client"
import { Ingredient } from "../../models/types/Ingredient"
import Button from "../../ui/Button"
import { Card } from "../../ui/Card"
import { Table } from "../../ui/Table"
import { IngredientModal } from "./components/ingredient-modal/IngredientModal"

type FetchIngredientsResponse = {
	data: Ingredient[]
	pagination: {
		offset: number
		pages: number
		limit: number
		total: string
	}
}

export default function IngredientsPage() {
	const [ingredients, setIngredients] = useState<Ingredient[]>([])
	const [isModalOpen, setIsModalOpen] = useState(false)
	const [modalMode, setModalMode] = useState<'add' | 'edit'>('add')
	const [currentIngredient, setCurrentIngredient] = useState<Ingredient | undefined>(undefined)
	const [currentPage, setCurrentPage] = useState(1)
	const [totalPages, setTotalPages] = useState(1)
	const [limit, setLimit] = useState(10)

	const fetchIngredients = useCallback(async (page: number = 1) => {
		try {
			const offset = (page - 1) * limit
			const response = await AxiosHttpClient.request<FetchIngredientsResponse>({
				method: 'GET',
				url: '/ingredients',
				params: { offset, limit },
			})
			setIngredients(response.data)
			setTotalPages(response.pagination.pages)
			setLimit(response.pagination.limit)
			setCurrentPage(page)
		} catch (error) {
			console.error('Erro ao buscar ingredientes:', error)
			setIngredients([])
		}
	}, [limit])

	const handleAddIngredient = () => {
		setModalMode('add')
		setCurrentIngredient(undefined)
		setIsModalOpen(true)
	}

	const handleEditIngredient = (ingredient: Ingredient) => {
		setModalMode('edit')
		setCurrentIngredient(ingredient)
		setIsModalOpen(true)
	}

	const handleSaveIngredient = () => {
		fetchIngredients(currentPage)
	}

	const handlePreviousPage = () => {
		if (currentPage > 1) {
			fetchIngredients(currentPage - 1)
		}
	}

	const handleNextPage = () => {
		if (currentPage < totalPages) {
			fetchIngredients(currentPage + 1)
		}
	}

	useEffect(() => {
		fetchIngredients(1)
	}, [fetchIngredients])

	return (
		<div className="flex flex-col gap-4">
			<Card>
				<div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
					<div>
						<div className="text-sm text-zinc-400">Ingredientes</div>
						<div className="text-base font-semibold">Controle de estoque</div>
					</div>
					<div className="flex gap-2">
						<input
							className="w-full rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-sm outline-none placeholder:text-zinc-500 focus:border-zinc-700 md:w-80"
							placeholder="Buscar ingrediente..."
						/>
						<Button color="emerald" onClick={handleAddIngredient}>
							+ Novo
						</Button>
					</div>
				</div>
			</Card>
			<Table>
				<thead className="bg-zinc-950 text-left text-xs uppercase tracking-wide text-zinc-500">
					<tr>
						<th className="px-4 py-3">Ingrediente</th>
						<th className="px-4 py-3"></th>
					</tr>
				</thead>
				<tbody>
					{ingredients.map((ingredient) => {
						return (
							<tr key={ingredient.id} className="border-t border-zinc-800 bg-zinc-950">
								<td className="px-4 py-3 font-medium">{ingredient.name}</td>
								<td className="px-4 py-3 text-right">
									<button
										className="rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-xs hover:bg-zinc-900/60"
										onClick={() => handleEditIngredient(ingredient)}
									>
										Editar
									</button>
								</td>
							</tr>
						)
					})}
				</tbody>
			</Table>
			<div className="flex items-center justify-between">
				<div className="text-sm text-zinc-400">
					Página {currentPage} de {totalPages}
				</div>
				<div className="flex gap-2">
					<Button className="bg-zinc-950 hover:bg-zinc-900" onClick={handlePreviousPage} disabled={currentPage === 1}>
						Anterior
					</Button>
					<Button className="bg-zinc-950 hover:bg-zinc-900" onClick={handleNextPage} disabled={currentPage === totalPages}>
						Próximo
					</Button>
				</div>
			</div>
			<IngredientModal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				onSave={handleSaveIngredient}
				ingredient={currentIngredient}
				mode={modalMode}
			/>
		</div>
	)
}

