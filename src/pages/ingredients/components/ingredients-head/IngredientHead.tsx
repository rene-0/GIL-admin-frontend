import { Plus, Search } from "lucide-react"

type IngredientsHeadProps = {
	openIngredientsModal: () => void
}

export function IngredientsHead({ openIngredientsModal }: IngredientsHeadProps) {
	return (
		<div className="flex flex-wrap items-center justify-between gap-4 mb-6">
			<div>
				<h2 className="text-2xl sm:text-3xl font-semibold">Ingredients</h2>
				<p className="text-sm text-zinc-500">Gerenciamento de ingredientes</p>
			</div>
			<div className="flex w-full min-w-0 items-center gap-3 sm:w-auto">
				<div className="min-w-0 flex-1 sm:w-60 h-11 rounded-xl bg-[#191b20] border border-[#23252b] px-4 flex items-center gap-3 text-zinc-400">
					<Search size={18} />
					<input
						placeholder="Buscar..."
						className="min-w-0 bg-transparent outline-none flex-1 text-sm"
					/>
				</div>
				<button onClick={openIngredientsModal} aria-label="Adicionar" className="shrink-0 w-11 h-11 rounded-xl bg-[#191b20] border border-[#23252b] flex items-center justify-center">
					<Plus className="cursor-pointer" size={18} />
				</button>
			</div>
		</div>
	)
}
