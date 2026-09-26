import { useCallback, useEffect, useState } from "react"
import { AxiosHttpClient } from "../../../../helpers/axios-http-client"
import { Conversation } from "../../../../models/types/Conversation"
import { Message } from "../../../../models/types/Message"
import { socket } from "../web-socket/WebSocketProvider"
import { ConversationContext } from "./ConversationContext"

type ConversationContextProviderProps = {
	children: React.ReactNode
}

export function ConversationContextProvider({ children }: ConversationContextProviderProps) {
	const [conversations, setConversations] = useState<Conversation[]>([])
	const [selectedConversationId, setSelectedConversationId] = useState<Conversation['id']>()

	const selectedConversation = conversations.find(conversation => conversation.id === selectedConversationId)

	const addConversation = useCallback((conversation: Conversation) => {
		setConversations((oldConversations) => [conversation, ...oldConversations])
	}, [])

	const updateConversation = useCallback((id: string, patch: Partial<Conversation>) => {
		if (id === selectedConversationId && patch?.status === 'closed') {
			setSelectedConversationId(undefined)
		}
		setConversations((prev) => prev.map((conversation) => (conversation.id === id ? { ...conversation, ...patch } : conversation)).filter(conversation => conversation.status !== 'closed'))
	}, [selectedConversationId])

	const updateConversationSocketWrapper = useCallback((conversation: Conversation) => {
		updateConversation(conversation.id, conversation)
	}, [updateConversation])

	const selectConversation = (conversationId: Conversation['id']) => {
		if (conversationId === selectedConversationId) {
			return
		}

		setSelectedConversationId(conversationId)
	}

	const onNewMessage = useCallback((message: Message) => {
		updateConversation(message.conversationId, { message })
	}, [updateConversation])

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
		socket.on("new-message", onNewMessage)
		socket.on("new-conversation", addConversation)
		socket.on("update-conversation", updateConversationSocketWrapper)
		return () => {
			socket.off("new-conversation", addConversation)
			socket.off("update-conversation", updateConversationSocketWrapper)
			socket.off("new-message", onNewMessage)
		}
	}, [onNewMessage, updateConversation, addConversation, updateConversationSocketWrapper])

	return (
		<ConversationContext.Provider
			value={{
				states: {
					conversations,
					selectedConversation,
				},
				selectConversation,
				deselectConversation: () => setSelectedConversationId(undefined),
				updateConversation,
			}}
		>
			{children}
		</ConversationContext.Provider>
	)
}
