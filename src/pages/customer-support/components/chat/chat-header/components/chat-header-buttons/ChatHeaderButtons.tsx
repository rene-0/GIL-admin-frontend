import { useContext } from "react"
import { twMerge } from "tailwind-merge"
import { Contact } from "../../../../../../../models/types/Contact"
import { ChatContext } from "../../../../../context/chat/ChatContext"

export function ChatHeaderButtons() {
	const { states: { selectedContact }, updateContact } = useContext(ChatContext)

	function toggleMode(next: Contact['mode']) {
		if (!selectedContact) {
			return
		}
		updateContact(selectedContact.id, { mode: next })
	}

	return (
		<div className="flex flex-wrap items-center gap-2">
			<button
				onClick={() => toggleMode("HUMAN")}
				className={twMerge(
					"rounded-xl border px-3 py-2 text-xs transition",
					selectedContact?.mode === "HUMAN"
						? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
						: "border-zinc-800 bg-zinc-950/40 text-zinc-300 hover:bg-zinc-900/60"
				)}
				title="Pausa a IA e deixa o atendente responder"
			>
				{selectedContact?.mode === "HUMAN" ? 'Atendente assumiu' : 'Assumir atendimento'}
			</button>
			<button
				onClick={() => toggleMode("AI")}
				className={twMerge(
					"rounded-xl border px-3 py-2 text-xs transition",
					selectedContact?.mode === "AI"
						? "border-sky-500/40 bg-sky-500/15 text-sky-300"
						: "border-zinc-800 bg-zinc-950/40 text-zinc-300 hover:bg-zinc-900/60"
				)}
				title="Retoma respostas automáticas da IA"
			>
				Modo IA
			</button>
			<button
				className="rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-xs text-zinc-300 hover:bg-zinc-900/60"
				title="Aqui você poderia abrir dados do pedido, tags, etc."
			>
				Detalhes
			</button>
		</div>
	)
}