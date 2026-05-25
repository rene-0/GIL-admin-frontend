import { useCallback, useContext, useEffect, useRef } from "react"
import { ChatContext } from "../../../../../customer-support/context/chat/ChatContext"
import { ChatMessage } from "./components/ChatMessage"

export function ChatMessages() {
	const { states: { messages, isLoadingMessages, selectedConversation }, loadMoreMessages } = useContext(ChatContext)
	const scrollContainerRef = useRef<HTMLDivElement>(null)
	const prevScrollHeightRef = useRef<number>(0)

	const handleScroll = useCallback(() => {
		if (!scrollContainerRef.current) {
			return
		}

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
		<div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-6 py-6 bg-[radial-gradient(circle_at_top,rgba(56,189,248,.08),transparent_30%)]">
			<div className="mx-auto flex flex-col gap-5">
				{messages.map((message) =>
					<ChatMessage
						content={message.content}
						createdAt={message.createdAt}
						sender={message.sender}
						contactName={selectedConversation?.contact.name || 'Cliente'}
					/>
				)}
			</div>
		</div>
	)
}