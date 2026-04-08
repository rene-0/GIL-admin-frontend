import { twMerge } from "tailwind-merge"
import { Badge } from "../../../../../../../ui/Badge"

type Sender = "customer" | "ai" | "agent"

type ChatMessageProps = {
	sender: Sender
	at: string
	text: string
	contactName: string
}

export function ChatMessage({ sender, at, text, contactName }: ChatMessageProps) {
	const formattedAt = new Date(at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })

	let bubleClasses = "bg-emerald-500/10 border-emerald-500/20 text-zinc-100"
	if (sender === "customer") {
		bubleClasses = "bg-zinc-950/40 border-zinc-800 text-zinc-100"
	} else if (sender === "ai") {
		bubleClasses = "bg-sky-500/10 border-sky-500/20 text-zinc-100"
	}

	let senderLabel = "Atendente"
	if (sender === "customer") {
		senderLabel = contactName
	} else if (sender === "ai") {
		senderLabel = "IA"
	}

	let senderVariant: "success" | "info" | "neutral" = "success"
	if (sender === "customer") {
		senderVariant = "neutral"
	} else if (sender === "ai") {
		senderVariant = "info"
	}

	return (
		<div className={twMerge("flex", sender === "customer" ? "justify-start" : "justify-end")}>
			<div className="max-w-[85%] md:max-w-[70%]">
				<div className="mb-1 flex items-center gap-2 text-xs text-zinc-500">
					<Badge variant={senderVariant}>{senderLabel}</Badge>
					<span>{formattedAt}</span>
				</div>
				<div className={twMerge("rounded-2xl border px-3 py-2 text-sm leading-relaxed", bubleClasses)}>
					{text}
				</div>
			</div>
		</div>
	)
}