import { useContext, useState } from "react"
import { AxiosHttpClient } from "../../../../../../helpers/axios-http-client"
import { ConversationContext } from "../../../../context/conversation/ConversationContext"

export function ChatInput() {
	const [message, setMessage] = useState('')
	const { states: { selectedConversation } } = useContext(ConversationContext)
	const isAiMode = selectedConversation?.mode === 'ai'

	const sendMessage = async () => {
		try {
			if (!message.trim()) {
				return
			}
			if (!selectedConversation?.id) {
				return
			}
			await AxiosHttpClient.request({
				url: '/messages',
				method: 'POST',
				data: {
					content: message,
					conversationId: selectedConversation.id,
				},
			})
			setMessage('')
		} catch (error) {
			console.error('Error sending message:', error)
		}
	}

	const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
		if (event.key === 'Enter' && !event.shiftKey) {
			event.preventDefault()
			sendMessage()
		}
	}

	return (
		<footer className="border-t border-white/5 p-4">
			<div className="flex items-end gap-3 rounded-3xl border border-white/10 bg-white/3 p-3 backdrop-blur-xl">
				<textarea
					rows={1}
					placeholder="Digite uma mensagem..."
					className="disabled:cursor-not-allowed max-h-40 min-h-11 px-2 py-2 flex-1 resize-none bg-transparent text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
					value={message}
					onChange={(e) => setMessage(e.target.value)}
					onKeyDown={handleKeyDown}
					disabled={isAiMode}
				/>
				<button
					disabled={isAiMode}
					className="disabled:bg-sky-800/50 disabled:cursor-not-allowed flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-lg shadow-sky-500/20 transition-all hover:bg-sky-400"
					onClick={sendMessage}
				>
					→
				</button>
			</div>
		</footer>
	)
}