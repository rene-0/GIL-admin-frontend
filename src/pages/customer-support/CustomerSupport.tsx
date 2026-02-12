import { useMemo, useState } from "react"
import { Card } from "../../ui/Card"
import { Chat } from "./components/chat/Chat"
import { ContactList } from "./components/contacts-list/ContactList"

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

export default function CustomerSupport() {
	const [contacts, setContacts] = useState<Contact[]>(demoContacts)
	const [selectedId, setSelectedId] = useState<string>(demoContacts[0]?.id ?? "")

	const selected = useMemo(() => contacts.find((c) => c.id === selectedId) ?? null, [contacts, selectedId])

	function updateContact(id: string, patch: Partial<Contact>) {
		setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)))
	}

	function addMessage(contactId: string, msg: Omit<Message, "id">) {
		setContacts((prev) =>
			prev.map((c) => {
				if (c.id !== contactId) return c
				const m: Message = { ...msg, id: `${Date.now()}_${Math.random().toString(16).slice(2)}` }
				return {
					...c,
					messages: [...c.messages, m],
					lastMessage: msg.text,
					lastAt: msg.at,
					unread: c.id === selectedId ? 0 : c.unread + 1,
				}
			})
		)
	}

	function selectContact(id: string) {
		setSelectedId(id)
		// zera unread
		setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)))
	}

	return (
		<div className="bg-zinc-950 text-zinc-100">
			<div className="mx-auto max-w-7xl p-4">
				<div className="grid gap-4 lg:grid-cols-[360px_1fr]">
					<ContactList selectedId={selectedId} selectContact={selectContact} />
					<Card className="flex min-h-[70vh] flex-col overflow-hidden p-0">
						{!selected ? (
							<div className="flex flex-1 items-center justify-center p-8 text-zinc-400">
								Selecione uma conversa para começar.
							</div>
						) : (
							<Chat
								selectedContact={selected}
								addMessage={addMessage}
								updateContact={updateContact}
							/>
						)}
					</Card>
				</div>
				<div className="mt-4 text-xs text-zinc-500">
					Clique em <span className="text-zinc-300">“Assumir atendimento”</span> para parar a <span className="text-zinc-300">IA</span> ou envie uma mensagem.
				</div>
			</div>
		</div>
	)
}
