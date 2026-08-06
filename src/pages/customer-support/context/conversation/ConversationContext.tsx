import { createContext } from "react"
import { Conversation } from "../../../../models/types/Conversation"

type States = {
	conversations: Conversation[]
	selectedConversation?: Conversation
}

type ConversationContextType = {
	states: States
	selectConversation: (conversationId: Conversation['id']) => void
	updateConversation: (conversationId: Conversation['id'], patch: Partial<Conversation>) => void
}

export const ConversationContext = createContext<ConversationContextType>({
	states: {
		conversations: [],
		selectedConversation: undefined,
	},
	selectConversation: () => { },
	updateConversation: () => { },
})