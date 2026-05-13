import { Order } from "../../../models/types/Orders"

type OrderBadgeStatusProps = {
	status: Order['status']
}

export function OrderBadgeStatus({ status }: OrderBadgeStatusProps) {
	switch (status) {
		case "done":
			return <div className="inline-block px-3 py-2 rounded-xl bg-emerald-500/10 text-emerald-400 text-sm border border-emerald-500/20">Completo</div>
		case "accepted":
			return <div className="inline-block px-3 py-2 rounded-xl bg-blue-500/10 text-blue-400 text-sm border border-blue-500/20">Aceito</div>
		case "pending":
			return <div className="inline-block px-3 py-2 rounded-xl bg-yellow-500/10 text-yellow-400 text-sm border border-yellow-500/20">Pendente</div>
		default:
			return <div className="inline-block px-3 py-2 rounded-xl bg-red-500/10 text-red-400 text-sm border border-red-500/20">Cancelado</div>
	}
}