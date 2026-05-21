import { createContext } from "react"
import { Contact } from "../../../../models/types/Contact"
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
	updateContact: (contactId: Contact['id'], patch: Partial<Contact>) => void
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
	updateContact: () => { },
	loadMoreMessages: () => { },
})