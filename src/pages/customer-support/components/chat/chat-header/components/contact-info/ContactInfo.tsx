import { useContext } from "react"
import { formatPhone } from "../../../../../../../helpers/formatPhone"
import { Dot } from "../../../../../../../ui/Dot"
import { ChatContext } from "../../../../../context/chat/ChatContext"

export function ContactInfo() {
	const { states: { selectedContact } } = useContext(ChatContext)

	return (
		<div className="min-w-0">
			<div className="flex items-center gap-2">
				<div className="truncate text-sm font-semibold">{selectedContact?.name}</div>
				{selectedContact?.mode === "AI" ? (
					<>
						<Dot className="bg-sky-400" />
						<span className="text-xs text-zinc-400">IA ativa</span>
					</>
				) : (
					<>
						<Dot className="bg-emerald-400" />
						<span className="text-xs text-zinc-400">Atendente assumiu</span>
					</>
				)}
			</div>
			<div className="mt-1 text-xs text-zinc-400">{formatPhone(selectedContact?.phone || '')}</div>
		</div>
	)
}