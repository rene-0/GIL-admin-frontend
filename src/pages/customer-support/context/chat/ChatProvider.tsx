import { useEffect, useState } from "react"
import { AxiosHttpClient } from "../../../../helpers/axios-http-client"
import { Contact } from "../../../../models/types/Contact"
import { Message } from "../../../../models/types/Message"
import { socket } from "../web-socket/WebSocketProvider"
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

export function ChatContextProvider({ children }: ChatContextProviderProps) {
	const [contacts, setContacts] = useState<Contact[]>(demoContacts)
	const [selectedContactId, setSelectedContactId] = useState<Contact['id']>()
	const [messages, setMessages] = useState<Message[]>([])

	const selectedContact = contacts.find(contact => contact.id === selectedContactId)

	const loadMessages = async (contactId: Contact['id']) => {
		try {
			const messages = await AxiosHttpClient.request<Message[]>({
				method: 'GET',
				url: `/api/messages`,
				params: { contactId: '1' },
			})
			setMessages(messages)
		} catch (error) {
			console.error("Failed to load messages for contact", contactId, error)
			// fallback to demo messages if API call fails
			setMessages([])
		}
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

	function addMessage(message: Message) {
		if (message.sender !== 'agent') {
			return
		}
		setContacts((oldContacts) => // might want to hash this out for performance if the contact list grows a lot, but for now it's ok
			oldContacts.map((contact) => {
				if (contact.id !== message.contactId) {
					return contact
				}
				return {
					...contact,
					lastMessage: message.content,
					lastMessageAt: message.createdAt,
					unread: contact.id === selectedContact?.id ? 0 : contact.unread + 1,
				}
			})
		)
		setMessages((oldMessages) => [...oldMessages, message])
	}

	useEffect(() => {
		socket.on("new-message", (data: Message) => {
			console.log("Received new message via WebSocket:", data)
			addMessage(data)
			updateLastMessage()
		})
		return () => {
			socket.off("new-message")
		}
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