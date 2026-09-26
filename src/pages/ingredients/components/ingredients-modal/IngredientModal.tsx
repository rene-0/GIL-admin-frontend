import { Beef, Loader2, X } from "lucide-react"
import { useEffect, useState } from "react"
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
	const [isLoading, setIsLoading] = useState(false)

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault()
		try {
			setIsLoading(true)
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
		} finally {
			setIsLoading(false)
		}
	}

	useEffect(() => {
		if (!isOpen) {
			setFormData(emptyIngredient)
			return
		}
		setFormData(ingredient || emptyIngredient)
	}, [ingredient, isOpen])

	if (!isOpen) {
		return null
	}

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-3 sm:p-6">
			<div className="flex max-h-[calc(100dvh-1.5rem)] flex-col sm:max-h-[calc(100dvh-3rem)] w-full max-w-2xl rounded-3xl border border-[#23252b] bg-[#111214] shadow-2xl overflow-hidden">
				<div className="flex shrink-0 items-center justify-between gap-3 px-4 py-4 sm:px-8 sm:py-6 border-b border-[#23252b]">
					<div>
						<h2 className="text-xl sm:text-2xl font-semibold text-white">
							{mode === 'add' ? 'Adicionar Ingrediente' : 'Editar Ingrediente'}
						</h2>
						<p className="text-sm text-zinc-500 mt-1">Preencha os dados.</p>
					</div>
					<Button
						onClick={onClose}
						className="shrink-0 w-11 h-11 rounded-xl border border-[#23252b] bg-[#181a1f] hover:bg-[#1d2026] transition flex items-center justify-center text-zinc-400 hover:text-white"
					>
						<X size={18} />
					</Button>
				</div>
				<form onSubmit={handleSubmit} className="min-h-0 overflow-y-auto p-4 sm:p-8 space-y-8">
					<section>
						<div className="flex items-center gap-3 mb-4">
							<div className="shrink-0 w-10 h-10 rounded-xl bg-[#181a1f] border border-[#23252b] flex items-center justify-center text-zinc-400">
								<Beef size={18} />
							</div>
							<div>
								<h3 className="text-lg font-medium text-white">Nome</h3>
								<p className="text-sm text-zinc-500">Obrigatório</p>
							</div>
						</div>
						<div className="h-12 rounded-xl border border-[#23252b] bg-[#111214] px-4 flex items-center gap-3">
							<input
								type="text"
								value={formData.name}
								onChange={(e) => setFormData({ ...formData, name: e.target.value })}
								placeholder="Insira o nome do ingrediente"
								className="min-w-0 w-full flex-1 bg-transparent outline-none text-white placeholder:text-zinc-600"
							/>
							{isLoading && (
								<Loader2
									size={16}
									className="animate-spin text-zinc-500"
								/>
							)}
						</div>
					</section>
					<div className="flex shrink-0 flex-wrap justify-end gap-3">
						<Button
							type="button"
							onClick={onClose}
							className="h-12 px-6 rounded-xl border border-[#23252b] bg-[#181a1f] text-white hover:bg-[#1d2026] transition"
						>
							Cancelar
						</Button>
						<Button type="submit" color="emerald" className="h-12 px-6">Salvar Ingrediente</Button>
					</div>
				</form>
			</div>
		</div>
	)
}
