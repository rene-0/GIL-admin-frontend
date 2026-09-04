import { Order } from "../../../models/types/Orders"
import { OrderBadgeStatus } from "./OrderStatusBadge"

type OrdersTableProps = {
	orders: Order[]
	selectOrder: (orderId: Order['id']) => void
}

const formatDate = (date: string) => {
	return new Date(date).toLocaleDateString('pt-BR', {
		day: "numeric",
		month: "numeric",
		year: "numeric",
		hour: "numeric",
		minute: "numeric"
	})
}

const formatDeliveryType = (deliveryType?: Order['deliveryType']) => {
	if (deliveryType === 'delivery') return 'Entrega'
	if (deliveryType === 'takeout') return 'Retirar'
	return 'Não informado'
}

const formatDeliveryFee = (deliveryFee?: Order['deliveryFee']) => {
	return deliveryFee?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) || '—'
}
const formatPaymentType = (paymentType?: Order['paymentType']) => {
	if (paymentType === 'money') return 'Dinheiro'
	if (paymentType === 'card') return 'Cartão'
	return 'Não informado'
}

export function OrdersTable({ orders, selectOrder }: OrdersTableProps) {
	return (
		<div className="bg-[#181a1f] border border-[#23252b] rounded-2xl overflow-hidden">
			<table className="w-full">
				<thead className="border-b border-[#23252b]">
					<tr className="text-left text-sm text-zinc-500">
						<th className="px-6 py-4 font-medium">ID</th>
						<th className="px-6 py-4 font-medium">Cliente</th>
						<th className="px-6 py-4 font-medium">Pagamento</th>
						<th className="px-6 py-4 font-medium">Entrega/Retirar</th>
						<th className="px-6 py-4 font-medium">Endereço</th>
						<th className="px-6 py-4 font-medium">Status</th>
						<th className="px-6 py-4 font-medium">Total</th>
						<th className="px-6 py-4 font-medium">Taxa de entrega</th>
						<th className="px-6 py-4 font-medium">Data</th>
					</tr>
				</thead>
				<tbody>
					{orders.map((order, index) => (
						<tr
							key={`${order.id}-${index}`}
							className="border-b border-[#23252b] hover:bg-[#1d2026] transition cursor-pointer"
							onClick={() => selectOrder(order.id)}
						>
							<td className="px-6 text-sm">{order.id}</td>
							<td className="px-6 text-sm text-zinc-300">{order.contact?.name || 'Estabelecimento'}</td>
							<td className="px-6 text-sm text-zinc-300">{formatPaymentType(order.paymentType)}</td>
							<td className="px-6 text-sm text-zinc-400 max-w-48 truncate" title={formatDeliveryType(order.deliveryType)}>{formatDeliveryType(order.deliveryType)}</td>
							<td className="px-6 text-sm text-zinc-400 max-w-48 truncate" title={order.address || ''}>{order.address || '—'}</td>
							<td className="px-6">
								<OrderBadgeStatus status={order?.status || 'canceled'} />
							</td>
							<td className="px-6 py-4 text-sm">{order.total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
							<td className="px-6 text-sm">{formatDeliveryFee(order.deliveryFee)}</td>
							<td className="px-6 text-sm text-zinc-500">{formatDate(order.createdAt)}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}