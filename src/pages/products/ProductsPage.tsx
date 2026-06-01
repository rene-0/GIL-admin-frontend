import { useCallback, useEffect, useState } from "react"
import { AxiosHttpClient } from "../../helpers/axios-http-client"
import { Product } from "../../models/types/Product"
import { ProductModal } from "./components/product-modal/ProductModal"
import { ProductsHead } from "./components/products-head/ProductsHead"
import { ProductsPagination } from "./components/products-pagination/ProductsPagination"
import { ProductsTable } from "./components/products-table/ProductsTable"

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
		setCurrentProduct(undefined)
		setIsModalOpen(true)
	}

	const handleEditProduct = (product: Product) => {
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
		<main className="flex-1 bg-[#111214] border border-[#1d1f24] rounded-3xl overflow-hidden flex flex-col">
			<section className="flex-1 flex flex-col p-6 border-r border-[#1d1f24]">
				<ProductsHead openProductModal={handleAddProduct} />
				<ProductsTable products={products} handleEditProduct={handleEditProduct} />
				<ProductsPagination currentPage={currentPage} totalPages={totalPages} onPreviousPage={handlePreviousPage} onNextPage={handleNextPage} />
			</section>
			<ProductModal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				onSave={handleSaveProduct}
				selectedProductId={currentProduct?.id}
			/>
		</main>
	)
}
