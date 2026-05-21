import { useEffect, useState } from "react"
import { AxiosHttpClient } from "../../../../helpers/axios-http-client"
import { Contact } from "../../../../models/types/Contact"
import { Conversation } from "../../../../models/types/Conversation"
import { Message } from "../../../../models/types/Message"
import { socket } from "../web-socket/WebSocketProvider"
import { ChatContext } from "./ChatContext"

type ChatContextProviderProps = {
	children: React.ReactNode
}

const messageLimit = 20
export function ChatContextProvider({ children }: ChatContextProviderProps) {
	const [conversations, setConversations] = useState<Conversation[]>([])
	const [selectedConversationId, setSelectedConversationId] = useState<Conversation['id']>()
	const [messages, setMessages] = useState<Message[]>([])
	const [isLoadingMessages, setIsLoadingMessages] = useState(false)
	const [hasMoreMessages, setHasMoreMessages] = useState(true)
	const [messageOffset, setMessageOffset] = useState(0)

	const selectedConversation = conversations.find(conversation => conversation.id === selectedConversationId)

	const loadMessages = async (offset: number = 0) => {
		try {
			setIsLoadingMessages(true)
			const messages = await AxiosHttpClient.request<Message[]>({
				method: 'GET',
				url: `/messages`,
				params: { conversationId: selectedConversationId, offset, limit: messageLimit },
			})

			if (offset === 0) {
				setMessages(messages)
				setMessageOffset(messageLimit)
			} else {
				setMessages(prev => [...messages, ...prev])
				setMessageOffset(prev => prev + messageLimit)
			}

			setHasMoreMessages(messages.length === messageLimit)
		} catch (error) {
			console.error("Failed to load messages for contact", selectedConversationId, error)
			setMessages([])
			setHasMoreMessages(false)
		} finally {
			setIsLoadingMessages(false)
		}
	}

	function updateContact(id: string, patch: Partial<Contact>) {
		setConversations((prev) => prev.map((contact) => (contact.id === id ? { ...contact, ...patch } : contact)))
	}

	const selectConversation = (conversationId: Conversation['id']) => {
		setSelectedConversationId(conversationId)
		setMessageOffset(0)
		setHasMoreMessages(true)
		loadMessages(0)
	}

	const loadMoreMessages = () => {
		if (!selectedConversationId || isLoadingMessages || !hasMoreMessages) {
			return
		}
		loadMessages(messageOffset)
	}

	function addMessage(message: Message) {
		if (message.sender !== 'agent') {
			return
		}
		// setContacts((oldContacts) => // might want to hash this out for performance if the contact list grows a lot, but for now it's ok
		// 	oldContacts.map((contact) => {
		// 		if (contact.id !== message.contactId) {
		// 			return contact
		// 		}
		// 		return {
		// 			...contact,
		// 			lastMessage: message.content,
		// 			lastMessageAt: message.createdAt,
		// 			unread: contact.id === selectedContact?.id ? 0 : contact.unread + 1,
		// 		}
		// 	})
		// )
		setMessages((oldMessages) => [...oldMessages, message])
	}

	useEffect(() => {
		const fetchConversations = async () => {
			try {
				const conversations = await AxiosHttpClient.request<Conversation[]>({
					url: '/conversations',
					method: 'GET',
					params: { status: 'open' }
				})
				setConversations(conversations)
			} catch (error) {
				console.error('Error fetching conversations:', error)
				setConversations([])
			}
		}
		fetchConversations()
	}, [])


	useEffect(() => {
		socket.on("new-message", (data: Message) => {
			console.log("Received new message via WebSocket:", data)
			addMessage(data)
		})
		return () => {
			socket.off("new-message")
		}
	}, []) // Used latter for getting websocket updates

	return (
		<ChatContext.Provider
			value={{
				states: {
					conversations,
					selectedConversation,
					messages,
					isLoadingMessages,
					hasMoreMessages,
				},
				selectConversation,
				addMessage,
				updateContact,
				loadMoreMessages,
			}}
		>
			{children}
		</ChatContext.Provider>
	)
}