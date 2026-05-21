import { useCallback, useContext, useEffect, useRef } from "react"
import Markdown from "react-markdown"
import { ChatContext } from "../../../../../customer-support/context/chat/ChatContext"

export function ChatMessages() {
	const { states: { messages, isLoadingMessages, selectedConversation }, loadMoreMessages } = useContext(ChatContext)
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
		<div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-6 py-6 bg-[radial-gradient(circle_at_top,rgba(56,189,248,.08),transparent_30%)]">
			<div className="mx-auto flex flex-col gap-5">
				{messages.map((message) => {
					if (message.sender === 'customer') {
						return (
							<div className="flex justify-start">
								<div className="max-w-[75%]">
									<div className="mb-2 flex items-center gap-2 px-1">
										<span className="text-xs font-medium text-zinc-400">{selectedConversation?.contact.name}</span>
										<span className="text-xs text-zinc-600">{new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
									</div>
									<div className="rounded-3xl border border-white/5 bg-white/4 px-4 py-3 text-sm leading-relaxed text-zinc-100 backdrop-blur-sm">
										<Markdown>{message.content}</Markdown>
									</div>
								</div>
							</div>
						)
					}
					return (
						<div className="flex justify-end">
							<div className="max-w-[75%]">
								<div className="mb-2 flex items-center justify-end gap-2 px-1">
									<span className="rounded-full border border-sky-400/20 bg-sky-500/10 px-2 py-1 text-[11px] text-sky-300">IA</span>
									<span className="text-xs text-zinc-600">{new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
								</div>
								<div
									className="rounded-3xl border border-sky-400/20 bg-linear-to-br from-sky-500/20 to-blue-500/10 px-4 py-3 text-sm leading-relaxed text-zinc-100"
								>
									<Markdown>{message.content}</Markdown>
								</div>
							</div>
						</div>
					)
				})}
			</div>
		</div>
	)
}