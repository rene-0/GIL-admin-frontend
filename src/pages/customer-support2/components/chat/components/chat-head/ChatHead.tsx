import { useContext } from "react"
import { ChatContext } from "../../../../../customer-support/context/chat/ChatContext"

export function ChatHead() {
	const { states: { selectedConversation } } = useContext(ChatContext)
	const isAiMode = selectedConversation?.mode === 'ai'

	return (
		<header className="border-b border-white/5 bg-black/20 backdrop-blur-xl px-5 py-4">
			<div className="flex items-center justify-between gap-4">
				<div className="flex items-center gap-3">
					<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/15 font-semibold text-sky-300">
						{selectedConversation?.contact.name[0].toUpperCase()}
					</div>
					<div>
						<div className="flex items-center gap-2">
							<h1 className="font-medium">{selectedConversation?.contact.name}</h1>
							<div className="h-2 w-2 rounded-full bg-emerald-400" />
						</div>
						<p className="text-sm text-zinc-500">{isAiMode ? 'IA ativa' : ''}</p>
					</div>
				</div>
				<div className="flex items-center gap-2">
					<button className="cursor-pointer rounded-2xl border border-white/5 bg-white/3 px-4 py-2 text-sm text-zinc-300 transition-all hover:bg-white/6">
						Assumir atendimento
					</button>
					<button className="cursor-pointer rounded-2xl bg-sky-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-sky-500/20 transition-all hover:bg-sky-400">
						IA ativa
					</button>
				</div>
			</div>
		</header>
	)
}