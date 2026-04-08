import { useCallback, useContext, useEffect, useRef } from "react"
import { ChatContext } from "../../../context/chat/ChatContext"
import { ChatMessage } from "./components/chat-message/ChatMessage"

export function ChatMessages() {
	const { states: { messages, selectedContact, isLoadingMessages }, loadMoreMessages } = useContext(ChatContext)
	const scrollContainerRef = useRef<HTMLDivElement>(null)
	const prevScrollHeightRef = useRef<number>(0)

	const handleScroll = useCallback(() => {
		if (!scrollContainerRef.current) return

		const { scrollTop } = scrollContainerRef.current

		// Trigger load more when user scrolls to near the top
		if (scrollTop < 100 && !isLoadingMessages) {
			loadMoreMessages()
		}
	}, [isLoadingMessages, loadMoreMessages])

	useEffect(() => {
		const container = scrollContainerRef.current
		if (!container) return

		container.addEventListener('scroll', handleScroll)
		return () => container.removeEventListener('scroll', handleScroll)
	}, [handleScroll])

	// Maintain scroll position when new messages are prepended
	useEffect(() => {
		const container = scrollContainerRef.current
		if (!container) return

		const newScrollHeight = container.scrollHeight
		const diff = newScrollHeight - prevScrollHeightRef.current

		if (diff > 0) {
			container.scrollTop = diff
		}

		prevScrollHeightRef.current = newScrollHeight
	}, [messages])

	return (
		<div ref={scrollContainerRef} className="background-img flex-1 overflow-y-auto p-3">
			{isLoadingMessages && (
				<div className="text-center py-2 text-sm text-gray-500">
					Carregando mensagens anteriores...
				</div>
			)}
			<div className="flex flex-col gap-3">
				{messages.map((message) => (
					<ChatMessage
						key={message.id}
						sender={message.sender}
						at={message.createdAt}
						text={message.content}
						contactName={selectedContact?.name || ''}
					/>
				))}
			</div>
		</div>
	)
}