import { useCallback, useEffect, useState } from "react"
import { AxiosHttpClient } from "../../../../helpers/axios-http-client"
import { Conversation } from "../../../../models/types/Conversation"
import { Message } from "../../../../models/types/Message"
import { socket } from "../web-socket/WebSocketProvider"
import { ChatContext } from "./ChatContext"

type ChatContextProviderProps = {
	children: React.ReactNode
}

const messageLimit = 10
export function ChatContextProvider({ children }: ChatContextProviderProps) {
	const [conversations, setConversations] = useState<Conversation[]>([])
	const [selectedConversationId, setSelectedConversationId] = useState<Conversation['id']>()
	const [messages, setMessages] = useState<Message[]>([])
	const [isLoadingMessages, setIsLoadingMessages] = useState(false)
	const [hasMoreMessages, setHasMoreMessages] = useState(true)
	const [messageOffset, setMessageOffset] = useState(0)

	const selectedConversation = conversations.find(conversation => conversation.id === selectedConversationId)

	const loadMessages = async (conversationId: string, offset: number = 0) => {
		try {
			setIsLoadingMessages(true)
			const messages = await AxiosHttpClient.request<Message[]>({
				method: 'GET',
				url: `/messages`,
				params: { conversationId, offset, limit: messageLimit },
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
		setMessageOffset(0)
		setHasMoreMessages(true)
		loadMessages(conversationId, 0)
	}

	const loadMoreMessages = () => {
		if (!selectedConversationId || isLoadingMessages || !hasMoreMessages) {
			return
		}
		loadMessages(selectedConversationId, messageOffset)
	}

	const addMessage = useCallback((message: Message) => {
		setMessages((oldMessages) => [...oldMessages, message])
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
		socket.on("new-message", addMessage)
		socket.on("new-conversation", addConversation)
		socket.on("update-conversation", updateConversationSocketWrapper)
		return () => {
			socket.off("new-message", addMessage)
			socket.off("new-conversation", addConversation)
			socket.off("update-conversation", updateConversationSocketWrapper)
		}
	}, [addMessage, updateConversation, addConversation, updateConversationSocketWrapper]) // Used latter for getting websocket updates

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
				updateConversation,
				loadMoreMessages,
			}}
		>
			{children}
		</ChatContext.Provider>
	)
}