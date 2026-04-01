import clsx from "clsx"
import { useContext } from "react"
import { formatPhone } from "../../../../../../../../helpers/formatPhone"
import { Contact } from "../../../../../../../../models/types/Contact"
import { Badge } from "../../../../../../../../ui/Badge"
import { ChatContext } from "../../../../../../context/chat/ChatContext"

type ContactProps = {
	id: Contact['id']
	mode: Contact['mode']
	name: Contact['name']
	phone: Contact['phone']
	unread: number
	lastMessage: string
	lastMessageAt: string
	active: boolean
}

export function ContactCard({
	id,
	mode,
	name,
	phone,
	unread,
	lastMessage,
	lastMessageAt,
	active
}: ContactProps) {
	const { selectContact } = useContext(ChatContext)
	const modeBadge = mode === "AI" ? { variant: "info" as const, text: "IA" } : { variant: "success" as const, text: "Atendente" }
	return (
		<button
			key={id}
			onClick={() => selectContact(id)}
			className={clsx(
				"w-full rounded-2xl border p-3 text-left transition ",
				active
					? "border-zinc-700 bg-zinc-900/80"
					: "border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 hover:border-zinc-700"
			)}
		>
			<div className="flex items-start justify-between gap-2">
				<div className="min-w-0">
					<div className="flex items-center gap-2">
						<div className="truncate text-sm font-semibold">{name}</div>
						<Badge variant={modeBadge.variant}>{modeBadge.text}</Badge>
						{unread > 0 && <Badge variant="warn">{unread} novo</Badge>}
					</div>
					<div className="mt-1 truncate text-xs text-zinc-400">{formatPhone(phone)}</div>
				</div>
				<div className="shrink-0 text-xs text-zinc-500">{lastMessageAt}</div>
			</div>
			<div className="mt-2 line-clamp-2 text-sm text-zinc-300">{lastMessage}</div>
		</button>
	)
}