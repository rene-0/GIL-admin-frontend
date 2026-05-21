import { Hamburger } from "lucide-react"
import { Order } from "../../../../models/types/Orders"
import "./OrdersDetails.css"

type OrdersDetailProps = {
	selectedOrder?: Order
	onOpenOrderModal: () => void
}

type OrderStatus =
	| 'pending'
	| 'accepted'
	| 'done'
	| 'canceled'

const STATUS_OPTIONS: {
	value: OrderStatus
	label: string
}[] = [
		{ value: 'pending', label: 'Pendente' },
		{ value: 'accepted', label: 'Aceito' },
		{ value: 'done', label: 'Concluído' },
		{ value: 'canceled', label: 'Cancelado' },
	]

const statusColor: Record<OrderStatus, string> = {
	pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
	accepted: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
	done: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
	canceled: 'bg-red-500/10 text-red-400 border-red-500/20',
}

export function OrdersDetail({ selectedOrder, onOpenOrderModal }: OrdersDetailProps) {
	return (
		<aside data-active={!!selectedOrder?.id} className="w-105 p-6 bg-[#0f1013] data-[active=true]:flex flex-col hidden">
			<div className="flex items-start justify-between mb-6">
				<div>
					<h3 className="text-xl font-semibold"># {selectedOrder?.id}</h3>
					<p className="text-sm text-zinc-500">Detalhes do pedido</p>
				</div>
			</div>
			<div className="flex gap-2 flex-wrap mb-6">
				{STATUS_OPTIONS.map((status) =>
					<button
						key={selectedOrder?.id + status.value}
						type="button"
						// onClick={() => updateOrderStatus(order.id, status.value)}
						className={`rounded-lg px-3 py-2 text-sm transition-all border ${selectedOrder?.status === status.value ? statusColor[status.value] : 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-600'}`}
					>
						{status.label}
					</button>
				)}
			</div>
			{selectedOrder?.contact ? (
				<div className="border border-[#23252b] bg-[#181a1f] rounded-2xl p-5 mb-6">
					<h4 className="font-medium mb-4">Cliente</h4>
					<div className="space-y-3 text-sm">
						<div>
							<p className="text-zinc-500">Nome completo</p>
							<p>{selectedOrder?.contact?.name}</p>
						</div>
						<div>
							<p className="text-zinc-500">Telefone</p>
							<p>{selectedOrder?.contact?.phoneNumber}</p>
						</div>
					</div>
				</div>
			) : (
				<div className="border border-[#23252b] bg-[#181a1f] rounded-2xl p-5 mb-6">
					<h4 className="font-medium">Cliente do estabelecimento</h4>
				</div>
			)}
			<div className="border border-[#23252b] bg-[#181a1f] rounded-2xl p-5 flex-1">
				<div className="flex items-center justify-between mb-5">
					<h4 className="font-medium">Produtos</h4>
				</div>
				<div className="space-y-5 max-h-80 overflow-y-auto">
					{selectedOrder?.products.map((product, index) => (
						<div key={`${selectedOrder?.id}-${product.id}-${product.name}-${index}`} className="flex flex-col mr-2">
							<div className="flex items-center">
								<div className="text-emerald-400 mr-1"><Hamburger size={18} /></div>
								<p className="text-sm font-medium">{product.name}</p>
								<p className="text-sm font-black ml-auto">{product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
							</div>
							<ul>
								{product.ingredients.map((ingredient) => <li className="text-xs text-zinc-500 mt-1 ml-8 list-disc">{ingredient.name}</li>)}
							</ul>
						</div>
					))}
				</div>
			</div>
			<div className="grid grid-cols-3 gap-3 mt-6">
				<button onClick={onOpenOrderModal} className="cursor-pointer h-11 rounded-xl bg-white text-black text-sm font-medium">Editar</button>
			</div>
		</aside>
	)
}