import { Product } from "../../../../models/types/Product"

type ProductsTableProps = {
	products: Product[]
	handleEditProduct: (product: Product) => void
}

export function ProductsTable({ products, handleEditProduct }: ProductsTableProps) {
	return (
		<div className="bg-[#181a1f] border border-[#23252b] rounded-2xl overflow-hidden">
			<table className="w-full">
				<thead className="border-b border-[#23252b]">
					<tr className="text-left text-sm text-zinc-500">
						<th className="px-6 py-4 font-medium">ID</th>
						<th className="px-6 py-4 font-medium">Nome</th>
						<th className="px-6 py-4 font-medium">Preço</th>
						<th className="px-6 py-4 font-medium">Ingredientes</th>
					</tr>
				</thead>
				<tbody>
					{products.map((product, index) => (
						<tr
							key={`${product.id}-${index}`}
							className="border-b border-[#23252b] hover:bg-[#1d2026] transition cursor-pointer"
							onDoubleClick={() => handleEditProduct(product)}
						>
							<td className="px-6 py-4 text-sm">{product.id}</td>
							<td className="px-6 py-4 text-sm">{product.name}</td>
							<td className="px-6 py-4 text-sm text-zinc-300">{product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
							<td className="px-6 py-4 text-sm text-zinc-500">{product.ingredients.map(ing => ing.name).join(", ")}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}