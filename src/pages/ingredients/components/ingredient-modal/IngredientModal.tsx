import { useEffect, useState } from "react"
import Modal from "../../../../components/Modal"
import { AxiosHttpClient } from "../../../../helpers/axios-http-client"
import { Ingredient } from "../../../../models/types/Ingredient"
import Button from "../../../../ui/Button"

interface IngredientModalProps {
	isOpen: boolean
	onClose: () => void
	onSave: () => void
	ingredient?: Ingredient
	mode: 'add' | 'edit'
}

const emptyIngredient: Ingredient = {
	id: '',
	name: '',
	createdAt: '',
	updatedAt: '',
}

export function IngredientModal({ isOpen, onClose, onSave, ingredient, mode }: IngredientModalProps) {
	const [formData, setFormData] = useState<Ingredient>(ingredient || emptyIngredient)

	useEffect(() => {
		setFormData(ingredient || emptyIngredient)
	}, [ingredient])

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		try {
			const payload = {
				name: formData.name,
			}

			if (mode === 'add') {
				await AxiosHttpClient.request({ method: 'POST', url: '/ingredients', data: payload })
			} else {
				await AxiosHttpClient.request({ method: 'PUT', url: `/ingredients/${ingredient?.id}`, data: payload })
			}

			onSave()
			onClose()
		} catch (error) {
			console.error('Erro ao salvar ingrediente:', error)
		}
	}

	return (
		<Modal className="max-w-3/12" isOpen={isOpen} onClose={onClose}>
			<h2 className="mb-4 text-lg font-semibold text-white">
				{mode === 'add' ? 'Adicionar Ingrediente' : 'Editar Ingrediente'}
			</h2>
			<form onSubmit={handleSubmit} className="space-y-4">
				<div>
					<label className="block text-sm font-medium text-zinc-300">Nome</label>
					<input
						type="text"
						value={formData.name}
						onChange={(e) => setFormData({ ...formData, name: e.target.value })}
						className="mt-1 w-full rounded border border-zinc-700 bg-zinc-800 px-3 py-2 text-white focus:border-zinc-500 focus:outline-none"
						required
					/>
				</div>
				{/* <div>
					<label className="block text-sm font-medium text-zinc-300">Estoque</label>
					<input
						type="number"
						step="0.1"
						value={formData.stock}
						onChange={(e) => setFormData({ ...formData, stock: parseFloat(e.target.value) || 0 })}
						className="mt-1 w-full rounded border border-zinc-700 bg-zinc-800 px-3 py-2 text-white focus:border-zinc-500 focus:outline-none"
						required
					/>
				</div> */}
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
