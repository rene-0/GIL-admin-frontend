import { useEffect, useState } from "react"
import Modal from "../../../../components/Modal"
import { AxiosHttpClient } from "../../../../helpers/axios-http-client"
import { Ingredient } from "../../../../models/types/Ingredient"
import { Product } from "../../../../models/types/Product"
import Button from "../../../../ui/Button"


interface ProductModalProps {
	isOpen: boolean
	onClose: () => void
	onSave: () => void
	product?: Product
	mode: 'add' | 'edit'
}

const emptyProduct: Product = { id: '', name: '', price: 0, ingredients: [], createdAt: '', updatedAt: '' }

export function ProductModal({ isOpen, onClose, onSave, product, mode }: ProductModalProps) {
	const [formData, setFormData] = useState<Product>(product || emptyProduct)
	const [selectedIngredientId, setSelectedIngredientId] = useState('')
	const [availableIngredients, setAvailableIngredients] = useState<Ingredient[]>([])

	const notAddedIngredients = availableIngredients.filter((ingredient) => !formData.ingredients.some(ing => ing.id === ingredient.id))

	const addIngredient = () => {
		if (selectedIngredientId) {
			const ingredient = notAddedIngredients.find(ing => ing.id === selectedIngredientId)
			if (ingredient) {
				setFormData({ ...formData, ingredients: [...formData.ingredients, ingredient] })
			}
			setSelectedIngredientId('')
		}
	}

	const removeIngredient = (index: number) => {
		setFormData({ ...formData, ingredients: formData.ingredients.filter((_, i) => i !== index) })
	}

	const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
		event.preventDefault()
		try {
			const productData = {
				name: formData.name,
				price: formData.price,
				ingredientIds: formData.ingredients.map(ingredient => ingredient.id)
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
			// TODO: Mostrar toast de erro
		}
	}

	useEffect(() => {
		if (isOpen) {
			const fetchIngredients = async () => {
				try {
					const response = await AxiosHttpClient.request<Ingredient[]>({ method: 'GET', url: '/ingredients' })
					setAvailableIngredients(response)
				} catch (error) {
					console.error('Erro ao buscar ingredientes:', error)
					setAvailableIngredients([])
				}
			}
			fetchIngredients()
		}
	}, [isOpen])

	return (
		<Modal isOpen={isOpen} onClose={onClose}>
			<h2 className="mb-4 text-lg font-semibold text-white">
				{mode === 'add' ? 'Adicionar Produto' : 'Editar Produto'}
			</h2>
			<form onSubmit={handleSubmit} className="space-y-4">
				<div>
					<label className="block text-sm font-medium text-zinc-300">Nome</label>
					<input
						type="text"
						value={formData.name}
						onChange={(event) => setFormData({ ...formData, name: event.target.value })}
						className="mt-1 w-full rounded border border-zinc-700 bg-zinc-800 px-3 py-2 text-white focus:border-zinc-500 focus:outline-none"
						required
					/>
				</div>
				<div>
					<label className="block text-sm font-medium text-zinc-300">Preço</label>
					<input
						type="number"
						step="0.01"
						value={formData.price}
						onChange={(event) => setFormData({ ...formData, price: parseFloat(event.target.value) || 0 })}
						className="mt-1 w-full rounded border border-zinc-700 bg-zinc-800 px-3 py-2 text-white focus:border-zinc-500 focus:outline-none"
						required
					/>
				</div>
				<div>
					<label className="block text-sm font-medium text-zinc-300">Ingredientes</label>
					<div className="flex gap-2 mt-1">
						<select
							value={selectedIngredientId}
							onChange={(event) => setSelectedIngredientId(event.target.value)}
							className="flex-1 shrink min-w-0 rounded border border-zinc-700 bg-zinc-800 px-3 py-2 text-white focus:border-zinc-500 focus:outline-none"
						>
							<option value="">Selecione um ingrediente</option>
							{notAddedIngredients.map((ingredients) => (
								<option key={ingredients.id} value={ingredients.id}>
									{ingredients.name}
								</option>
							))}
						</select>
						<Button className="size-10" type="button" onClick={addIngredient} color="emerald">+</Button>
					</div>
					<ul className="mt-5 space-y-1 max-h-32 overflow-y-auto">
						{formData.ingredients.map((ingredient, index) => (
							<li key={index} className="flex items-center justify-between bg-zinc-800 px-3 py-2 rounded">
								<span>{ingredient.name}</span>
								<button
									type="button"
									onClick={() => removeIngredient(index)}
									className="text-red-400 hover:text-red-300 text-lg cursor-pointer"
								>
									×
								</button>
							</li>
						))}
					</ul>
				</div>
				<div className="flex justify-end space-x-2">
					<Button type="button" onClick={onClose}>
						Cancelar
					</Button>
					<Button type="submit" color="emerald">
						Salvar
					</Button>
				</div>
			</form>
		</Modal>
	)
}