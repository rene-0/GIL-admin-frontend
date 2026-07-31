type StatusCardsProps = {
	type: "automatic" | "open" | "closed"
	active: boolean
}

export function StatusCards({ type, active }: StatusCardsProps) {
	switch (type) {
		case 'automatic': {
			const activeCSS = active ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : ''
			return (
				<div className={`mt-6 rounded-2xl border border-[#23252b] bg-[#111214] p-4 ${activeCSS}`}>
					<div className="flex items-center justify-between">
						<span className="text-sm font-medium">Automático:</span>
						{active ? <div className="w-2.5 h-2.5 rounded-full bg-current" /> : <></>}
					</div>
					<p className={`text-xs leading-relaxed ${active ? 'text-current' : 'text-zinc-500'}`}>
						Utiliza os horários semanais e exceções.
					</p>
				</div>
			)
		}
		case 'open': {
			const activeCSS = active ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' : ''
			return (
				<div className={`mt-6 rounded-2xl border border-[#23252b] bg-[#111214] p-4 ${activeCSS}`}>
					<div className="flex items-center justify-between">
						<span className="text-sm font-medium">Aberto manualmente:</span>
						{active ? <div className="w-2.5 h-2.5 rounded-full bg-current" /> : <></>}
					</div>
					<p className={`text-xs leading-relaxed ${active ? 'text-current' : 'text-zinc-500'}`}>
						A lanchonete permanecerá aberta até voltar ao modo automático.
					</p>
				</div>
			)
		}
		default: {
			const activeCSS = active ? 'bg-red-500/10 border-red-500/20 text-red-400' : ''
			return (
				<div className={`mt-6 rounded-2xl border border-[#23252b] bg-[#111214] p-4 ${activeCSS}`}>
					<div className="flex items-center justify-between">
						<span className="text-sm font-medium">Fechado manualmente:</span>
						{active ? <div className="w-2.5 h-2.5 rounded-full bg-current" /> : <></>}
					</div>
					<p className={`text-xs leading-relaxed ${active ? 'text-current' : 'text-zinc-500'}`}>
						Nenhum pedido será aceito até voltar ao modo automático.
					</p>
				</div>
			)
		}
	}
}