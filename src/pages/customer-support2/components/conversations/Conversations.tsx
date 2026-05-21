import { useContext } from "react"
import { ChatContext } from "../../../customer-support/context/chat/ChatContext"

export function Conversations() {
	const { selectConversation, states: { selectedConversation, conversations } } = useContext(ChatContext)
	return (
		<aside className="w-90 shrink-0 rounded-3xl border border-white/5 bg-white/3 backdrop-blur-xl overflow-hidden flex flex-col">
			<div className="border-b border-white/5 p-4">
				<div className="flex items-center justify-between">
					<h2 className="text-sm font-semibold tracking-wide">Conversas</h2>
					<span className="rounded-full border border-white/10 bg-white/3 px-2.5 py-1 text-xs text-zinc-400">12</span>
				</div>
				<input
					placeholder="Buscar conversa..."
					className="mt-4 h-11 w-full rounded-2xl border border-white/5 bg-black/20 px-4 text-sm outline-none transition-all placeholder:text-zinc-500 focus:border-sky-500/30 focus:bg-black/30"
				/>
			</div>
			<div className="flex-1 overflow-y-auto p-3">
				<div className="flex flex-col gap-2">
					{conversations.map(conversation => {
						const active = conversation.id === selectedConversation?.id
						return (
							<button
								key={'conversation ' + conversation.id}
								className={`cursor-pointer group rounded-2xl border p-3 text-left transition-all duration-200 ${active ? `border-sky-500/20 bg-sky-500/8 shadow-[0_0_0_1px_rgba(56,189,248,0.10)]` : `border-transparent bg-white/3 hover:bg-white/5 hover:border-white/10`}`}
								onClick={() => selectConversation(conversation.id)}
							>
								<div className="flex gap-3">
									<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-500/15 text-sm font-semibold text-sky-300">{conversation.contact.name[0].toUpperCase()}</div>
									<div className="min-w-0 flex-1">
										<div className="flex items-start justify-between gap-2">
											<div className="min-w-0">
												<div className="truncate text-sm font-medium">{conversation.contact.name}</div>
												<div className="mt-1 truncate text-xs text-zinc-500">{conversation.contact.phoneNumber}</div>
											</div>
											<span className="text-xs text-zinc-500">14:32</span>
										</div>
										<div className="mt-3 line-clamp-2 text-sm text-zinc-400">{conversation?.message?.content}</div>
										<div className="mt-3 flex items-center gap-2">
											<span className="rounded-full border border-sky-500/20 bg-sky-500/10 px-2 py-1 text-[11px] text-sky-300">IA</span>
											<span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-2 py-1 text-[11px] text-amber-300">2 novas</span>
										</div>
									</div>
								</div>
							</button>
						)
					})}
				</div>
			</div>
		</aside>
	)
}