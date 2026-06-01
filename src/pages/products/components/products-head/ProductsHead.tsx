import { Plus, Search } from "lucide-react"

type ProductsHeadProps = {
	openProductModal: () => void
}

export function ProductsHead({ openProductModal }: ProductsHeadProps) {
	return (
		<div className="flex items-center justify-between mb-8">
			<div>
				<h2 className="text-3xl font-semibold">Produtos</h2>
				<p className="text-sm text-zinc-500">Gerenciamento de produtos</p>
			</div>
			<div className="flex items-center gap-3">
				<div className="w-70 h-11 rounded-xl bg-[#191b20] border border-[#23252b] px-4 flex items-center gap-3 text-zinc-400">
					<Search size={18} />
					<input
						placeholder="Buscar..."
						className="bg-transparent outline-none flex-1 text-sm"
					/>
				</div>
				<button onClick={openProductModal} className="w-11 h-11 rounded-xl bg-[#191b20] border border-[#23252b] flex items-center justify-center">
					<Plus className="cursor-pointer" size={18} />
				</button>
			</div>
		</div>
	)
}