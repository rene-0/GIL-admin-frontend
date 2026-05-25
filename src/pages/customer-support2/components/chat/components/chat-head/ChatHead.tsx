import { useContext } from "react"
import { AxiosHttpClient } from "../../../../../../helpers/axios-http-client"
import { ChatContext } from "../../../../../customer-support/context/chat/ChatContext"

const selectedButtonStyle = 'bg-sky-500 shadow-sky-500/20 hover:bg-sky-400 font-medium text-white shadow-lg'
const unselectedButtonStyle = 'border border-white/5 bg-white/3 text-zinc-300 hover:bg-white/6'

export function ChatHead() {
	const { states: { selectedConversation }, updateConversation } = useContext(ChatContext)
	const isAiMode = selectedConversation?.mode === 'ai'

	const handleTakeControl = async () => {
		try {
			await AxiosHttpClient.request({
				url: `/conversations/${selectedConversation?.id}`,
				method: 'PUT',
				data: { mode: 'agent' },
			})
			updateConversation(selectedConversation!.id, { mode: 'agent' })
		} catch (error) {
			console.error('Error taking control of the conversation:', error)
		}
	}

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
						<p className="text-sm text-zinc-500">{isAiMode ? 'IA ativa' : 'Atendimento humano'}</p>
					</div>
				</div>
				<div className="flex items-center gap-2">
					<button className={`cursor-pointer rounded-2xl px-4 py-2 text-sm transition-colors ${isAiMode ? unselectedButtonStyle : selectedButtonStyle}`} onClick={handleTakeControl}>
						Assumir atendimento
					</button>
					<button
						disabled={!isAiMode}
						className={`rounded-2xl px-4 py-2 text-sm transition-colors ${isAiMode ? selectedButtonStyle : unselectedButtonStyle} disabled:cursor-not-allowed disabled:opacity-50`}>
						IA ativa
					</button>
				</div>
			</div>
		</header>
	)
}