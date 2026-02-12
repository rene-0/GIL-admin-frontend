import { Badge } from "../ui/Badge"
import { Card } from "../ui/Card"
import { Table } from "../ui/Table"

const demo = [
	{ name: "Pão brioche", unit: "un", stock: 34, min: 20 },
	{ name: "Hambúrguer 120g", unit: "un", stock: 18, min: 25 },
	{ name: "Queijo", unit: "kg", stock: 3.2, min: 2.0 },
]

export default function IngredientsPage() {
	return (
		<div className="flex flex-col gap-4">
			<Card>
				<div className="text-sm text-zinc-400">Ingredientes</div>
				<div className="text-base font-semibold">Controle de estoque</div>
			</Card>
			<Table>
				<thead className="bg-zinc-950/40 text-left text-xs uppercase tracking-wide text-zinc-500">
					<tr>
						<th className="px-4 py-3">Ingrediente</th>
						<th className="px-4 py-3">Unidade</th>
						<th className="px-4 py-3">Estoque</th>
						<th className="px-4 py-3">Mínimo</th>
						<th className="px-4 py-3">Alerta</th>
					</tr>
				</thead>
				<tbody>
					{demo.map((i) => {
						const low = i.stock < i.min
						return (
							<tr key={i.name} className="border-t border-zinc-800 bg-zinc-900/30">
								<td className="px-4 py-3 font-medium">{i.name}</td>
								<td className="px-4 py-3 text-zinc-300">{i.unit}</td>
								<td className="px-4 py-3">{i.stock}</td>
								<td className="px-4 py-3 text-zinc-300">{i.min}</td>
								<td className="px-4 py-3">
									<Badge variant={low ? "danger" : "success"}>{low ? "Repor" : "OK"}</Badge>
								</td>
							</tr>
						)
					})}
				</tbody>
			</Table>
		</div>
	)
}
