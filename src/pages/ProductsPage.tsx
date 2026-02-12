import { Badge } from "../ui/Badge"
import Button from "../ui/Button"
import { Card } from "../ui/Card"
import { Table } from "../ui/Table"

const demo = [
	{ name: "X-Burger", price: 22.9, active: true, category: "Lanches" },
	{ name: "Batata Frita", price: 12.0, active: true, category: "Acompanhamentos" },
	{ name: "Milkshake", price: 16.5, active: false, category: "Bebidas" },
]

export default function ProductsPage() {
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
						<Button color="emerald">
							+ Novo
						</Button>
					</div>
				</div>
			</Card>

			<Table>
				<thead className="bg-zinc-950/40 text-left text-xs uppercase tracking-wide text-zinc-500">
					<tr>
						<th className="px-4 py-3">Nome</th>
						<th className="px-4 py-3">Categoria</th>
						<th className="px-4 py-3">Preço</th>
						<th className="px-4 py-3">Status</th>
						<th className="px-4 py-3"></th>
					</tr>
				</thead>
				<tbody>
					{demo.map((p) => (
						<tr key={p.name} className="border-t border-zinc-800 bg-zinc-900/30">
							<td className="px-4 py-3 font-medium">{p.name}</td>
							<td className="px-4 py-3 text-zinc-300">{p.category}</td>
							<td className="px-4 py-3">R$ {p.price.toFixed(2)}</td>
							<td className="px-4 py-3">
								<Badge variant={p.active ? "success" : "neutral"}>{p.active ? "Ativo" : "Inativo"}</Badge>
							</td>
							<td className="px-4 py-3 text-right">
								<button className="rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-xs hover:bg-zinc-900/60">
									Editar
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</Table>
		</div>
	)
}
