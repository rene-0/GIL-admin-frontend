import { useCallback, useEffect, useState } from "react"
import { AxiosHttpClient } from "../../helpers/axios-http-client"
import { Ingredient } from "../../models/types/Ingredient"
import { IngredientsHead } from "./components/ingredients-head/IngredientHead"
import { IngredientModal } from "./components/ingredients-modal/IngredientModal"
import { IngredientsPagination } from "./components/ingredients-pagination/IngredientsPagination"
import { IngredientsTable } from "./components/ingredients-table/IgredientsTable"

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
		<main className="flex-1 bg-[#111214] border border-[#1d1f24] rounded-3xl overflow-hidden flex flex-col">
			<section className="flex-1 flex flex-col p-6 border-r border-[#1d1f24]">
				<IngredientsHead openIngredientsModal={handleAddIngredient} />
				<IngredientsTable ingredients={ingredients} handleEditIngredient={handleEditIngredient} />
				<IngredientsPagination currentPage={currentPage} totalPages={totalPages} onPreviousPage={handlePreviousPage} onNextPage={handleNextPage} />
			</section>
			<IngredientModal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				mode={modalMode}
				ingredient={currentIngredient}
				onSave={handleSaveIngredient}
			/>
		</main>
	)
}

