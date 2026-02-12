import { ChatHeader } from "./chat-header/ChatHeader"
import { ChatMessageInput } from "./chat-message-input/ChatMessageInput"
import { ChatMessages } from "./chat-messages/ChatMessages"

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

type ChatProps = {
	selectedContact: Contact
	addMessage: (contactId: string, msg: Omit<Message, "id">) => void
	updateContact: (id: string, patch: Partial<Contact>) => void
}

// function nowHHMM() {
// 	const d = new Date()
// 	const hh = String(d.getHours()).padStart(2, "0")
// 	const mm = String(d.getMinutes()).padStart(2, "0")
// 	return `${hh}:${mm}`
// }

export function Chat({ selectedContact, addMessage, updateContact }: ChatProps) {
	function toggleMode(next: Mode) {
		if (!selectedContact) return
		updateContact(selectedContact.id, { mode: next })
		// Acho que por enquanto não sera enviado mensagem automática
		// const text =
		// 	next === "HUMAN"
		// 		? "Atendimento assumido por um atendente. A IA foi pausada."
		// 		: "Atendimento automático retomado. A IA está ativa novamente."
		// addMessage(selectedContact.id, { sender: "ai", text, at: nowHHMM() })
	}

	return (
		<>
			<ChatHeader
				chatMode={selectedContact.mode}
				contactName={selectedContact.name}
				contactPhone={selectedContact.phone}
				toggleMode={toggleMode}
			/>
			<ChatMessages
				contactName={selectedContact.name}
				messages={selectedContact.messages}
			/>
			<ChatMessageInput
				selectedContact={selectedContact}
				addMessage={addMessage}
				updateContact={updateContact}
			/>
		</>
	)
}