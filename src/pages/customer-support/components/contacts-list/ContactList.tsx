import { useContext, useMemo, useState } from "react"
import { Badge } from "../../../../ui/Badge"
import { Card } from "../../../../ui/Card"
import { ChatContext } from "../../context/chat/ChatContext"
import { Contacts } from "./components/contacts/Contacts"

export function ContactList() {
	const [query, setQuery] = useState("")
	const { states: { contacts } } = useContext(ChatContext)

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase()
		if (!q) return contacts
		return contacts.filter((c) => {
			const hay = `${c.name} ${c.phone} ${c.lastMessage}`.toLowerCase()
			return hay.includes(q)
		})
	}, [contacts, query])

	return (
		<Card className="overflow-hidden p-0">
			<div className="border-b border-zinc-800 p-3">
				<div className="flex items-center justify-between gap-2">
					<div className="text-sm font-semibold">Conversas</div>
					<Badge variant="neutral">{contacts.length}</Badge>
				</div>
				<div className="mt-3 flex gap-2">
					<input
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						className="w-full rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-zinc-700"
						placeholder="Buscar nome, número, mensagem..."
					/>
				</div>
			</div>
			<div className="max-h-[70vh] overflow-auto p-2">
				{filtered.length === 0
					? (<div className="p-4 text-sm text-zinc-400">Nenhum contato encontrado.</div>)
					: (<Contacts />)
				}
			</div>
		</Card>
	)
}