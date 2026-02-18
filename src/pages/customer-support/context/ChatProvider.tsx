import { useEffect, useState } from "react"
import { Contact } from "../../../models/types/Contact"
import { Message } from "../../../models/types/Message"
import { ChatContext } from "./ChatContext"

type ChatContextProviderProps = {
	children: React.ReactNode
}

const demoContacts: Contact[] = [
	{
		id: "c1",
		name: "Mariana",
		phone: "+55 11 98888-1234",
		lastMessage: "Queria um X-salada e uma coca.",
		lastMessageAt: "14:21",
		unread: 2,
		mode: "AI",
	},
	{
		id: "c2",
		name: "João",
		phone: "+55 21 97777-4567",
		lastMessage: "Tem opção sem cebola?",
		lastMessageAt: "13:55",
		unread: 0,
		mode: "HUMAN",
	},
	{
		id: "c3",
		name: "Ana (Mesa 7)",
		phone: "5511999999999",
		lastMessage: "Pode mandar mais 2 águas?",
		lastMessageAt: "12:42",
		unread: 1,
		mode: "AI",
	},
]

const demoChatMessagesByContactId: Record<string, Message[]> = {
	'c1': [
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
	'c2': [
		{ id: "m1", sender: "customer", text: "Boa tarde! Tem opção sem cebola?", at: "13:55" },
		{ id: "m2", sender: "ai", text: "Tem sim! Você quer remover cebola de qual lanche?", at: "13:56" },
		{ id: "m3", sender: "agent", text: "Oi! Sem problema 😊 Qual lanche você quer e se é para retirada ou entrega?", at: "13:57" },
	],
	'c3': [
		{ id: "m1", sender: "customer", text: "Pode mandar mais 2 águas?", at: "12:42" },
		{ id: "m2", sender: "ai", text: "Claro! 2 águas. Quer gás ou sem gás?", at: "12:43" },
	],
}

export function ChatContextProvider({ children }: ChatContextProviderProps) {
	const [contacts, setContacts] = useState<Contact[]>(demoContacts)
	const [selectedContactId, setSelectedContactId] = useState<Contact['id']>()
	const [messages, setMessages] = useState<Message[]>([])

	const selectedContact = contacts.find(contact => contact.id === selectedContactId)

	const loadMessages = (contactId: Contact['id']) => {
		setMessages(demoChatMessagesByContactId[contactId])
	}

	const updateLastMessage = () => {// Used latter
	}

	function updateContact(id: string, patch: Partial<Contact>) {
		setContacts((prev) => prev.map((contact) => (contact.id === id ? { ...contact, ...patch } : contact)))
	}

	const selectContact = (contactId: Contact['id']) => {
		setSelectedContactId(contactId)
		loadMessages(contactId)
	}

	function addMessage(contactId: string, message: Omit<Message, "id">) {
		setContacts((oldContacts) =>
			oldContacts.map((contact) => {
				if (contact.id !== contactId) {
					return contact
				}
				return {
					...contact,
					lastMessage: message.text,
					lastMessageAt: message.at,
					unread: contact.id === selectedContact?.id ? 0 : contact.unread + 1,
				}
			})
		)
		setMessages((oldMessages) => [...oldMessages, { ...message, id: `${Date.now()}_${Math.random().toString(16).slice(2)}` }])
	}

	useEffect(() => {

	}, []) // Used latter for getting websocket updates

	return (
		<ChatContext.Provider
			value={{
				states: {
					contacts,
					selectedContact,
					messages
				},
				selectContact,
				addMessage,
				updateContact,
			}}
		>
			{children}
		</ChatContext.Provider>
	)
}