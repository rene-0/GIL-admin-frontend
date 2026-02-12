import clsx from "clsx"
import { useMemo, useState } from "react"
import { formatPhone } from "../../../../helpers/formatPhone"
import { Badge } from "../../../../ui/Badge"
import { Card } from "../../../../ui/Card"

type Mode = "AI" | "HUMAN"
type Sender = "customer" | "ai" | "agent"

type Message = {
	id: string
	sender: Sender
	text: string
	at: string // "14:32"
}

type Contact = {
	id: string
	name: string
	phone: string
	lastMessage: string
	lastAt: string
	unread: number
	mode: Mode // who currently "owns" the conversation
	messages: Message[]
}

type ContactListProps = {
	selectedId: string | null
	selectContact: (id: string) => void
}

const demoContacts: Contact[] = [
	{
		id: "c1",
		name: "Mariana",
		phone: "+55 11 98888-1234",
		lastMessage: "Queria um X-salada e uma coca.",
		lastAt: "14:21",
		unread: 2,
		mode: "AI",
		messages: [
			{ id: "m1", sender: "customer", text: "Oi! Vocês entregam aqui no Centro?", at: "14:18" },
			{ id: "m2", sender: "ai", text: "Entregamos sim 😊 Qual é o seu endereço (rua e número)?", at: "14:19" },
			{ id: "m3", sender: "customer", text: "Rua A, 123. E queria um X-salada e uma coca.", at: "14:21" },
			{
				id: "m4",
				sender: "ai",
				text: "Perfeito! X-salada + Coca. Quer adicionar batata? E confirma o pagamento (pix/cartão/dinheiro)?",
				at: "14:22",
			},
		],
	},
	{
		id: "c2",
		name: "João",
		phone: "+55 21 97777-4567",
		lastMessage: "Tem opção sem cebola?",
		lastAt: "13:55",
		unread: 0,
		mode: "HUMAN",
		messages: [
			{ id: "m1", sender: "customer", text: "Boa tarde! Tem opção sem cebola?", at: "13:55" },
			{ id: "m2", sender: "ai", text: "Tem sim! Você quer remover cebola de qual lanche?", at: "13:56" },
			{ id: "m3", sender: "agent", text: "Oi! Sem problema 😊 Qual lanche você quer e se é para retirada ou entrega?", at: "13:57" },
		],
	},
	{
		id: "c3",
		name: "Ana (Mesa 7)",
		phone: "5511999999999",
		lastMessage: "Pode mandar mais 2 águas?",
		lastAt: "12:42",
		unread: 1,
		mode: "AI",
		messages: [
			{ id: "m1", sender: "customer", text: "Pode mandar mais 2 águas?", at: "12:42" },
			{ id: "m2", sender: "ai", text: "Claro! 2 águas. Quer gás ou sem gás?", at: "12:43" },
		],
	},
]

export function ContactList({ selectedId, selectContact }: ContactListProps) {
	const [query, setQuery] = useState("")
	const [contacts, setContacts] = useState<Contact[]>(demoContacts)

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
				{filtered.length === 0 ? (
					<div className="p-4 text-sm text-zinc-400">Nenhum contato encontrado.</div>
				) : (
					<div className="flex flex-col gap-2">
						{filtered.map((c) => {
							const active = c.id === selectedId
							const modeBadge = c.mode === "AI" ? { variant: "info" as const, text: "IA" } : { variant: "success" as const, text: "Atendente" }
							return (
								<button
									key={c.id}
									onClick={() => selectContact(c.id)}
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
												<div className="truncate text-sm font-semibold">{c.name}</div>
												<Badge variant={modeBadge.variant}>{modeBadge.text}</Badge>
												{c.unread > 0 && <Badge variant="warn">{c.unread} novo</Badge>}
											</div>
											<div className="mt-1 truncate text-xs text-zinc-400">{formatPhone(c.phone)}</div>
										</div>
										<div className="shrink-0 text-xs text-zinc-500">{c.lastAt}</div>
									</div>
									<div className="mt-2 line-clamp-2 text-sm text-zinc-300">{c.lastMessage}</div>
								</button>
							)
						})}
					</div>
				)}
			</div>
		</Card>
	)
}