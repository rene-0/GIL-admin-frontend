import { Hamburger, X } from "lucide-react"
import { AxiosHttpClient } from "../../../../helpers/axios-http-client"
import { Order } from "../../../../models/types/Orders"
import { AppToast } from "../../../../ui/toast/Toast"
import "./OrdersDetails.css"

type OrdersDetailProps = {
	selectedOrder?: Order
	onOpenOrderModal: () => void
	onClose: () => void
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

export function OrdersDetail({ selectedOrder, onOpenOrderModal, onClose }: OrdersDetailProps) {
	const updateOrderStatus = async (orderId: string | undefined, status: OrderStatus) => {
		try {
			if (!orderId) {
				return
			}

			await AxiosHttpClient.request({
				url: `/orders/${orderId}`,
				method: 'PUT',
				data: {
					status
				}
			})
			AppToast.success({ title: 'Sucesso', description: 'Status do pedido atualizado' })
		} catch (error) {
			console.log('Error', error)
			AppToast.error({ title: 'Error', description: 'Falha ao atualizar status do pedido' })
		}
	}

	const printOrder = () => {
		window.print()
	}

	return (
		<aside data-active={!!selectedOrder?.id} className="fixed inset-0 z-40 min-w-0 overflow-y-auto overscroll-contain p-4 sm:p-6 bg-[#0f1013] data-[active=true]:flex flex-col hidden min-[1600px]:static min-[1600px]:w-96 min-[1600px]:shrink-0">
			<div className="flex items-start justify-between mb-6">
				<div>
					<h3 className="break-words text-xl font-semibold"># {selectedOrder?.id}</h3>
					<p className="text-sm text-zinc-500">Detalhes do pedido</p>
				</div>
				<button type="button" aria-label="Fechar detalhes" onClick={onClose} className="shrink-0 rounded-xl p-2 text-zinc-400 hover:bg-white/10"><X size={20} /></button>
			</div>
			<div className="flex gap-2 flex-wrap mb-6">
				{STATUS_OPTIONS.map((status) =>
					<button
						key={selectedOrder?.id + status.value}
						type="button"
						onClick={() => updateOrderStatus(selectedOrder?.id, status.value)}
						className={`cursor-pointer rounded-lg px-3 py-2 text-sm transition-all border ${selectedOrder?.status === status.value ? statusColor[status.value] : 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-600'}`}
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
			<div className="border border-[#23252b] bg-[#181a1f] rounded-2xl p-5 mb-6">
				<h4 className="font-medium mb-4">Pagamento e atendimento</h4>
				<div className="space-y-3 text-sm">
					<div>
						<p className="text-zinc-500">Forma de pagamento</p>
						<p>{selectedOrder?.paymentType === 'money' ? 'Dinheiro' : selectedOrder?.paymentType === 'card' ? 'Cartão' : 'Não informado'}</p>
					</div>
					<div>
						<p className="text-zinc-500">Atendimento</p>
						<p>{selectedOrder?.deliveryType === 'dine_in' ? 'Consumo no local' : selectedOrder?.deliveryType === 'takeout' ? 'Retirada' : 'Entrega'}</p>
						{selectedOrder?.deliveryType === 'dine_in' && <p className="mt-2 break-words">Mesa: {selectedOrder.table?.name || 'Sem mesa'}</p>}
						{selectedOrder?.deliveryType === 'delivery' && (
							<>
								<p className="mt-3 text-zinc-500">Endereço</p>
								<p className="break-words">{selectedOrder.address || 'Não informado'}</p>
							</>
						)}
					</div>
				</div>
			</div>
			<div className="border border-[#23252b] bg-[#181a1f] rounded-2xl p-5 flex-1">
				<div className="flex items-center justify-between mb-5">
					<h4 className="font-medium">Produtos</h4>
				</div>
				<div className="space-y-5 max-h-80 overflow-y-auto">
					{selectedOrder?.orderProducts.map((orderProduct, index) => (
						<div key={`${selectedOrder?.id}-${orderProduct.product.id}-${orderProduct.product.name}-${index}`} className="flex flex-col mr-2">
							<div className="flex items-center">
								<div className="text-emerald-400 mr-1"><Hamburger size={18} /></div>
								<div className="font-bold text-sm text-zinc-50 mr-2">{orderProduct.quantity}x</div>
								<p title={orderProduct.product.name} className="min-w-0 flex-1 truncate text-sm font-medium">{orderProduct.product.name}</p>
								<p className="shrink-0 text-sm font-black ml-2">{orderProduct.product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
							</div>
							<ul>
								{orderProduct.product.ingredients.map((ingredient) => <li key={`${orderProduct.product.id}-${ingredient.id}`} className="text-xs text-zinc-500 mt-1 ml-8 list-disc">{ingredient.name}</li>)}
							</ul>
						</div>
					))}
				</div>
			</div>
			<div className="grid grid-cols-3 gap-3 mt-6">
				<button onClick={onOpenOrderModal} className="cursor-pointer h-11 rounded-xl bg-white text-black text-sm font-medium">Editar</button>
				<button onClick={printOrder} className="cursor-pointer h-11 rounded-xl bg-white text-black text-sm font-medium">Imprimir</button>
			</div>
		</aside>
	)
}
