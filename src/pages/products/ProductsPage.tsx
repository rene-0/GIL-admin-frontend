import { useCallback, useEffect, useState } from "react"
import { AxiosHttpClient } from "../../helpers/axios-http-client"
import { Product } from "../../models/types/Product"
import Button from "../../ui/Button"
import { Card } from "../../ui/Card"
import { Table } from "../../ui/Table"
import { ProductModal } from "./components/product-modal/ProductModal"

type FetchProductsResponse = {
	data: Product[]
	pagination: {
		offset: number
		pages: number
		limit: number
		total: string
	}
}


export default function ProductsPage() {
	const [products, setProducts] = useState<Product[]>([])
	const [isModalOpen, setIsModalOpen] = useState(false)
	const [modalMode, setModalMode] = useState<'add' | 'edit'>('add')
	const [currentProduct, setCurrentProduct] = useState<Product | undefined>(undefined)
	const [currentPage, setCurrentPage] = useState(1)
	const [totalPages, setTotalPages] = useState(1)
	const [limit, setLimit] = useState(10)

	const fetchProducts = useCallback(async (page: number = 1) => {
		try {
			const offset = (page - 1) * limit
			const response = await AxiosHttpClient.request<FetchProductsResponse>({
				method: 'GET',
				url: '/products',
				params: { offset, limit }
			})
			setProducts(response.data)
			setTotalPages(response.pagination.pages)
			setLimit(response.pagination.limit)
			setCurrentPage(page)
		} catch (error) {
			console.error('Erro ao buscar produtos:', error)
			setProducts([])
		}
	}, [limit])

	const handleAddProduct = () => {
		setModalMode('add')
		setCurrentProduct(undefined)
		setIsModalOpen(true)
	}

	const handleEditProduct = (product: Product) => {
		setModalMode('edit')
		setCurrentProduct(product)
		setIsModalOpen(true)
	}

	const handleSaveProduct = () => {
		fetchProducts(currentPage)
	}

	const handlePreviousPage = () => {
		if (currentPage > 1) {
			fetchProducts(currentPage - 1)
		}
	}

	const handleNextPage = () => {
		if (currentPage < totalPages) {
			fetchProducts(currentPage + 1)
		}
	}

	useEffect(() => {
		fetchProducts(1)
	}, [fetchProducts])

	return (
		<div className="flex flex-col gap-4">
			<Card>
				<div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
					<div>
						<div className="text-sm text-zinc-400">Produtos</div>
						<div className="text-base font-semibold">Gerencie seu cardápio</div>
					</div>
					<div className="flex gap-2">
						<input
							className="w-full rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-sm outline-none placeholder:text-zinc-500 focus:border-zinc-700 md:w-80"
							placeholder="Buscar produto..."
						/>
						<Button color="emerald" onClick={handleAddProduct}>
							+ Novo
						</Button>
					</div>
				</div>
			</Card>
			<Table>
				<thead className="bg-zinc-950 text-left text-xs uppercase tracking-wide text-zinc-500">
					<tr>
						<th className="px-4 py-3">Nome</th>
						<th className="px-4 py-3">Preço</th>
						<th className="px-4 py-3">Ingredientes</th>
						<th className="px-4 py-3"></th>
					</tr>
				</thead>
				<tbody>
					{products.map((product) => (
						<tr key={product.id} className="border-t border-zinc-800 bg-zinc-950">
							<td className="px-4 py-3 font-medium">{product.name}</td>
							<td className="px-4 py-3">{product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
							<td className="px-4 py-3 text-zinc-300">{product.ingredients.map(ing => ing.name).join(", ")}</td>
							<td className="px-4 py-3 text-right">
								<button
									className="rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-xs hover:bg-zinc-900/60"
									onClick={() => handleEditProduct(product)}
								>
									Editar
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</Table>
			<div className="flex items-center justify-between">
				<div className="text-sm text-zinc-400">
					Página {currentPage} de {totalPages}
				</div>
				<div className="flex gap-2">
					<Button
						className="bg-zinc-950 hover:bg-zinc-900"
						onClick={handlePreviousPage}
						disabled={currentPage === 1}
					>
						Anterior
					</Button>
					<Button
						className="bg-zinc-950 hover:bg-zinc-900"
						onClick={handleNextPage}
						disabled={currentPage === totalPages}
					>
						Próximo
					</Button>
				</div>
			</div>
			<ProductModal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				onSave={handleSaveProduct}
				product={currentProduct}
				mode={modalMode}
			/>
		</div>
	)
}
