import { createContext } from "react"
import { Conversation } from "../../../../models/types/Conversation"
import { Message } from "../../../../models/types/Message"

type States = {
	conversations: Conversation[]
	selectedConversation?: Conversation
	messages: Message[]
	isLoadingMessages: boolean
	hasMoreMessages: boolean
}

type ChatContextType = {
	states: States
	selectConversation: (conversationId: Conversation['id']) => void
	addMessage: (message: Message) => void
	updateConversation: (conversationId: Conversation['id'], patch: Partial<Conversation>) => void
	loadMoreMessages: () => void
}

export const ChatContext = createContext<ChatContextType>({
	states: {
		conversations: [],
		selectedConversation: undefined,
		messages: [],
		isLoadingMessages: false,
		hasMoreMessages: true,
	},
	selectConversation: () => { },
	addMessage: () => { },
	updateConversation: () => { },
	loadMoreMessages: () => { },
})