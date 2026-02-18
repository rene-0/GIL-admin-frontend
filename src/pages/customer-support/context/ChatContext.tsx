import { createContext } from "react"
import { Contact } from "../../../models/types/Contact"
import { Message } from "../../../models/types/Message"

type States = {
	contacts: Contact[]
	selectedContact?: Contact
	messages: Message[]
}

type ChatContextType = {
	states: States
	selectContact: (contactId: Contact['id']) => void
	addMessage: (contactId: Contact['id'], msg: Omit<Message, 'id'>) => void
	updateContact: (contactId: Contact['id'], patch: Partial<Contact>) => void
}

export const ChatContext = createContext<ChatContextType>({
	states: {
		contacts: [],
		selectedContact: undefined,
		messages: []
	},
	selectContact: () => { },
	addMessage: () => { },
	updateContact: () => { },
})