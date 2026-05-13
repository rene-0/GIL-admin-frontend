import { useState } from "react"
import { Badge } from "../ui/Badge"
import Button from "../ui/Button"
import { Card } from "../ui/Card"
import { Table } from "../ui/Table"
import { ProductModal } from "./products/components/product-modal/ProductModal"

interface Product {
	name: string
	price: number
	active: boolean
	category: string
}

const initialProducts: Product[] = [
	{ name: "X-Burger", price: 22.9, active: true, category: "Lanches" },
	{ name: "Batata Frita", price: 12.0, active: true, category: "Acompanhamentos" },
	{ name: "Milkshake", price: 16.5, active: false, category: "Bebidas" },
]

export default function ProductsPage() {
	const [products, setProducts] = useState<Product[]>(initialProducts)
	const [isModalOpen, setIsModalOpen] = useState(false)
	const [modalMode, setModalMode] = useState<'add' | 'edit'>('add')
	const [currentProduct, setCurrentProduct] = useState<Product | undefined>(undefined)
	const [editingIndex, setEditingIndex] = useState<number | null>(null)

	const handleAddProduct = () => {
		setModalMode('add')
		setCurrentProduct(undefined)
		setIsModalOpen(true)
	}

	const handleEditProduct = (index: number) => {
		setModalMode('edit')
		setCurrentProduct(products[index])
		setEditingIndex(index)
		setIsModalOpen(true)
	}

	const handleSaveProduct = (product: Product) => {
		if (modalMode === 'add') {
			setProducts([...products, product])
		} else if (editingIndex !== null) {
			const updatedProducts = [...products]
			updatedProducts[editingIndex] = product
			setProducts(updatedProducts)
		}
	}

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
						<th className="px-4 py-3">Categoria</th>
						<th className="px-4 py-3">Preço</th>
						<th className="px-4 py-3">Status</th>
						<th className="px-4 py-3"></th>
					</tr>
				</thead>
				<tbody>
					{products.map((p, index) => (
						<tr key={index} className="border-t border-zinc-800 bg-zinc-950">
							<td className="px-4 py-3 font-medium">{p.name}</td>
							<td className="px-4 py-3 text-zinc-300">{p.category}</td>
							<td className="px-4 py-3">R$ {p.price.toFixed(2)}</td>
							<td className="px-4 py-3">
								<Badge variant={p.active ? "success" : "neutral"}>{p.active ? "Ativo" : "Inativo"}</Badge>
							</td>
							<td className="px-4 py-3 text-right">
								<button
									className="rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-xs hover:bg-zinc-900/60"
									onClick={() => handleEditProduct(index)}
								>
									Editar
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</Table>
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
