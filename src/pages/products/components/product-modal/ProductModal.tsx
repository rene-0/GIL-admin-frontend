import { Beef, DollarSign, Hamburger, Loader2, X } from "lucide-react"
import { useEffect, useState } from "react"
import { AxiosHttpClient } from "../../../../helpers/axios-http-client"
import { Ingredient } from "../../../../models/types/Ingredient"
import { Product } from "../../../../models/types/Product"
import Button from "../../../../ui/Button"
import { IngredientSearchInput } from "./components/IngredientSearchInput"
import { ProductIngredient } from "./components/ProductIgredient"

type FormProduct = Omit<Product, 'createdAt' | 'updatedAt' | 'id'> & { id?: string }

const emptyProduct: FormProduct = {
	name: '',
	price: 0,
	active: true,
	ingredients: [],
}

interface ProductModalProps {
	isOpen: boolean
	onClose: () => void
	onSave: () => void
	selectedProductId?: string
}

export function ProductModal({ isOpen, onClose, onSave, selectedProductId }: ProductModalProps) {
	const [product, setProduct] = useState<FormProduct>(emptyProduct)
	const [isLoading, setIsLoading] = useState(false)

	const mode = selectedProductId ? 'edit' : 'add'

	const addIngredient = (ingredient: Ingredient) => {
		setProduct((oldProduct) => ({ ...oldProduct, ingredients: [...oldProduct.ingredients, ingredient] }))
	}

	const removeIngredient = (removedIndex: number) => {
		setProduct((oldProduct) => ({ ...oldProduct, ingredients: product.ingredients.filter((_, index) => index !== removedIndex) }))
	}

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		try {
			const productData = {
				name: product.name,
				price: product.price,
				active: product.active,
				ingredientIds: product.ingredients.map(ingredient => ingredient.id)
			}

			if (mode === 'add') {
				await AxiosHttpClient.request({ method: 'POST', url: '/products', data: productData })
			} else {
				await AxiosHttpClient.request({ method: 'PUT', url: `/products/${product?.id}`, data: productData })
			}

			onSave()
			onClose()
		} catch (error) {
			console.error('Erro ao salvar produto:', error)
		} finally {
			setIsLoading(false)
		}
	}

	useEffect(() => {
		const fetchProduct = async (productId: string) => {
			try {
				setIsLoading(true)
				const product = await AxiosHttpClient.request<Product>({
					method: 'GET',
					url: `/products/${productId}`
				})
				setProduct({
					id: product.id,
					name: product.name,
					price: product.price,
					active: product.active,
					ingredients: product.ingredients
				})
			} catch (error) {
				console.error('Erro ao buscar produto:', error)
			} finally {
				setIsLoading(false)
			}
		}

		if (mode === 'edit' && selectedProductId && isOpen) {
			fetchProduct(selectedProductId)
		}
	}, [isOpen, selectedProductId, mode])

	useEffect(() => {
		if (!isOpen) {
			setProduct(emptyProduct)
		}
	}, [isOpen])

	if (!isOpen) {
		return null
	}

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-3 sm:p-6">
			<div className="flex max-h-[calc(100dvh-1.5rem)] flex-col sm:max-h-[calc(100dvh-3rem)] w-full max-w-2xl rounded-3xl border border-[#23252b] bg-[#111214] shadow-2xl overflow-hidden">
				<div className="flex shrink-0 items-center justify-between gap-3 px-4 py-4 sm:px-8 sm:py-6 border-b border-[#23252b]">
					<div>
						<h2 className="text-xl sm:text-2xl font-semibold text-white">
							{mode === 'add' ? 'Adicionar Produto' : 'Editar Produto'}
						</h2>
						<p className="text-sm text-zinc-500 mt-1">Preencha os dados e selecione os ingredientes do produto.</p>
					</div>
					<button
						onClick={onClose}
						className="shrink-0 w-11 h-11 rounded-xl border border-[#23252b] bg-[#181a1f] hover:bg-[#1d2026] transition flex items-center justify-center text-zinc-400 hover:text-white"
					>
						<X size={18} />
					</button>
				</div>
				<form onSubmit={handleSubmit} className="min-h-0 overflow-y-auto p-4 sm:p-8 space-y-8">
					<section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
						<div className="min-w-0">
							<div className="flex items-center gap-3 mb-4">
								<div className="shrink-0 w-10 h-10 rounded-xl bg-[#181a1f] border border-[#23252b] flex items-center justify-center text-zinc-400">
									<Hamburger size={18} />
								</div>
								<div>
									<h3 className="text-lg font-medium text-white">Nome</h3>
									<p className="text-sm text-zinc-500">Obrigatório</p>
								</div>
							</div>
							<div className="h-12 rounded-xl border border-[#23252b] bg-[#111214] px-4 flex items-center gap-3">
								<input
									type="text"
									value={product.name}
									onChange={(event) => setProduct({ ...product, name: event.target.value })}
									placeholder="Nome do produto"
									className="min-w-0 w-full flex-1 bg-transparent outline-none text-white placeholder:text-zinc-600"
								/>
								{isLoading && (
									<Loader2
										size={16}
										className="animate-spin text-zinc-500"
									/>
								)}
							</div>
						</div>
						<div>
							<div className="flex items-center gap-3 mb-4">
								<div className="shrink-0 w-10 h-10 rounded-xl bg-[#181a1f] border border-[#23252b] flex items-center justify-center text-zinc-400">
									<DollarSign size={18} />
								</div>
								<div>
									<h3 className="text-lg font-medium text-white">Preço</h3>
									<p className="text-sm text-zinc-500">Obrigatório</p>
								</div>
							</div>
							<div className="h-12 rounded-xl border border-[#23252b] bg-[#111214] px-4 flex items-center gap-3">
								<input
									type="number"
									step="0.01"
									value={product.price}
									onChange={(event) => setProduct({ ...product, price: parseFloat(event.target.value) || 0 })}
									placeholder="Preço do produto"
									className="min-w-0 w-full flex-1 bg-transparent outline-none text-white placeholder:text-zinc-600"
								/>
								{isLoading && (
									<Loader2
										size={16}
										className="animate-spin text-zinc-500"
									/>
								)}
							</div>
						</div>
					</section>
					<label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#23252b] bg-[#181a1f] p-4">
						<input
							type="checkbox"
							checked={product.active}
							onChange={(event) => setProduct((current) => ({ ...current, active: event.target.checked }))}
							disabled={isLoading}
							aria-describedby="product-active-description"
							className="mt-1 h-4 w-4 shrink-0 accent-emerald-500"
						/>
						<span className="min-w-0">
							<span className="block text-sm font-medium text-white">Produto ativo</span>
							<span id="product-active-description" className="mt-1 block text-sm text-zinc-400">Produtos inativos não aparecem na busca para adicionar itens a pedidos.</span>
						</span>
					</label>
					<section>
						<div className="flex items-center gap-3 mb-4">
							<div className="shrink-0 w-10 h-10 rounded-xl bg-[#181a1f] border border-[#23252b] flex items-center justify-center text-zinc-400">
								<Beef size={18} />
							</div>
							<div>
								<h3 className="text-lg font-medium text-white">Ingredientes</h3>
								<p className="text-sm text-zinc-500">Escolha os ingredientes que fazem parte deste produto.</p>
							</div>
						</div>
						<IngredientSearchInput onSelect={(ingredient) => addIngredient(ingredient)} />
						<div className="space-y-5 mt-5">
							{product.ingredients.map((ingredient, index) => (
								<ProductIngredient
									key={`${index}-${ingredient.id}-${ingredient.name}`}
									ingredient={ingredient}
									onRemoveIngredient={() => removeIngredient(index)}
								/>
							))}
						</div>
					</section>
					<div className="flex shrink-0 flex-wrap justify-end gap-3">
						<button
							type="button"
							onClick={onClose}
							className="h-12 px-6 rounded-xl border border-[#23252b] bg-[#181a1f] text-white hover:bg-[#1d2026] transition"
						>
							Cancelar
						</button>
						<Button type="submit" color="emerald" className="h-12 px-6">
							Salvar Produto
						</Button>
					</div>
				</form>
			</div>
		</div>
	)
}
