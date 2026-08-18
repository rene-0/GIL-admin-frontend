import Markdown from "react-markdown"
import remarkBreaks from "remark-breaks"
import { Message } from "../../../../../../../models/types/Message"

type ChatMessageProps = {
	content: Message['content']
	createdAt: Message['createdAt']
	sender: Message['sender']
	contactName: string
}

export function ChatMessage({ contactName: customerName, content, createdAt, sender }: ChatMessageProps) {
	const formattedTime = new Date(createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

	if (sender === 'customer') {
		return (
			<div className="flex justify-start">
				<div className="max-w-[75%]">
					<div className="mb-2 flex items-center gap-2 px-1">
						<span className="text-xs font-medium text-zinc-400">{customerName}</span>
						<span className="text-xs text-zinc-600">{formattedTime}</span>
					</div>
					<div className="rounded-3xl border border-white/5 bg-white/4 px-4 py-3 text-sm leading-relaxed text-zinc-100 backdrop-blur-sm">
						<Markdown remarkPlugins={[remarkBreaks]}>{content}</Markdown>
					</div>
				</div>
			</div>
		)
	}

	if (sender === 'agent') {
		return (
			<div className="flex justify-end">
				<div className="max-w-[75%]">
					<div className="mb-2 flex items-center justify-end gap-2 px-1">
						<span className="rounded-full border border-yellow-400/20 bg-yellow-500/10 px-2 py-1 text-[11px] text-yellow-300">Atendente</span>
						<span className="text-xs text-zinc-600">{formattedTime}</span>
					</div>
					<div
						className="rounded-3xl border border-sky-400/20 bg-linear-to-br from-sky-500/20 to-blue-500/10 px-4 py-3 text-sm leading-relaxed text-zinc-100"
					>
						<Markdown remarkPlugins={[remarkBreaks]}>{content}</Markdown>
					</div>
				</div>
			</div>
		)
	}

	return (
		<div className="flex justify-end">
			<div className="max-w-[75%]">
				<div className="mb-2 flex items-center justify-end gap-2 px-1">
					<span className="rounded-full border border-sky-400/20 bg-sky-500/10 px-2 py-1 text-[11px] text-sky-300">{sender === 'ai' ? 'IA' : 'Automático'}</span>
					<span className="text-xs text-zinc-600">{formattedTime}</span>
				</div>
				<div
					className="rounded-3xl border border-sky-400/20 bg-linear-to-br from-sky-500/20 to-blue-500/10 px-4 py-3 text-sm leading-relaxed text-zinc-100"
				>
					<Markdown remarkPlugins={[remarkBreaks]}>{content}</Markdown>
				</div>
			</div>
		</div>
	)
}