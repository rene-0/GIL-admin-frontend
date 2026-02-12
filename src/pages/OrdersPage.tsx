import { Badge } from "../ui/Badge"
import { Card } from "../ui/Card"

type OrderStatus = "RECEBIDO" | "PREPARO" | "PRONTO"
type Order = {
	id: string
	customer: string
	total: number
	status: OrderStatus
	items: string[]
	minutesAgo: number
}

const demo: Order[] = [
	{ id: "1024", customer: "Mesa 3", total: 42.9, status: "RECEBIDO", items: ["X-Burger", "Batata"], minutesAgo: 2 },
	{ id: "1023", customer: "Delivery", total: 68.0, status: "PREPARO", items: ["X-Salada", "Refrigerante"], minutesAgo: 8 },
	{ id: "1022", customer: "Balcão", total: 18.5, status: "PRONTO", items: ["Coxinha"], minutesAgo: 12 },
]

const columns: { key: OrderStatus; title: string; badge: Parameters<typeof Badge>[0]["variant"] }[] = [
	{ key: "RECEBIDO", title: "Recebido", badge: "info" },
	{ key: "PREPARO", title: "Em preparo", badge: "warn" },
	{ key: "PRONTO", title: "Pronto", badge: "success" },
]

export default function OrdersPage() {
	return (
		<div className="flex flex-col gap-4">
			<div className="grid gap-4 md:grid-cols-3">
				<Card>
					<div className="text-sm text-zinc-400">Pedidos hoje</div>
					<div className="mt-1 text-2xl font-semibold">27</div>
				</Card>
				<Card>
					<div className="text-sm text-zinc-400">Em andamento</div>
					<div className="mt-1 text-2xl font-semibold">5</div>
				</Card>
				<Card>
					<div className="text-sm text-zinc-400">Faturamento (dia)</div>
					<div className="mt-1 text-2xl font-semibold">R$ 1.245,30</div>
				</Card>
			</div>

			<div className="grid gap-4 lg:grid-cols-3">
				{columns.map((col) => (
					<div key={col.key} className="flex min-w-0 flex-col gap-3">
						<div className="flex items-center justify-between">
							<div className="text-sm font-semibold">{col.title}</div>
							<Badge variant={col.badge}>{demo.filter((o) => o.status === col.key).length}</Badge>
						</div>

						<div className="flex flex-col gap-3">
							{demo
								.filter((o) => o.status === col.key)
								.map((o) => (
									<Card key={o.id}>
										<div className="flex items-start justify-between gap-2">
											<div className="min-w-0">
												<div className="text-sm font-semibold">#{o.id} • {o.customer}</div>
												<div className="mt-1 text-xs text-zinc-400">{o.items.join(" • ")}</div>
											</div>
											<div className="text-right">
												<div className="text-sm font-semibold">R$ {o.total.toFixed(2)}</div>
												<div className="text-xs text-zinc-500">{o.minutesAgo} min</div>
											</div>
										</div>

										<div className="mt-3 flex gap-2">
											<button className="rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-xs hover:bg-zinc-900/60">
												Ver
											</button>
											<button className="rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-3 py-2 text-xs text-emerald-300 hover:bg-emerald-500/20">
												Avançar status
											</button>
										</div>
									</Card>
								))}
						</div>
					</div>
				))}
			</div>
		</div>
	)
}
