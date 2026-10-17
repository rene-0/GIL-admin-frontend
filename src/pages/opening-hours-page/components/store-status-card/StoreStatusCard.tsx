import { Lock, LockOpen, Settings2 } from "lucide-react"
import { StatusCards } from "./components/StatusCards"

type StoreStatus = "automatic" | "open" | "closed"

type StoreStatusCardProps = {
	value: StoreStatus
}

export function StoreStatusCard({ value }: StoreStatusCardProps) {
	let selectedIcon

	switch (value) {
		case 'automatic':
			selectedIcon = <Settings2 size={20} className="text-emerald-400" />
			break
		case 'open':
			selectedIcon = <LockOpen size={20} className="text-blue-400" />
			break

		default:
			selectedIcon = <Lock size={20} className="text-red-400" />
			break
	}

	return (
		<div className="rounded-3xl border border-[#23252b] min-w-0 bg-[#181a1f] p-4 sm:p-6">
			<div className="flex items-start gap-4">
				<div className="shrink-0 w-12 h-12 rounded-2xl border border-[#2b2f38] bg-[#111214] flex items-center justify-center">
					{selectedIcon}
				</div>
				<div className="flex-1">
					<h2 className="text-lg font-semibold text-white">Status da Loja</h2>
					<p className="text-sm text-zinc-500 mt-1">Controle manualmente o funcionamento da lanchonete.</p>
				</div>
			</div>
			<StatusCards active={value === 'automatic'} type="automatic" />
			<StatusCards active={value === 'open'} type="open" />
			<StatusCards active={value === 'closed'} type="closed" />
		</div>
	)
}
