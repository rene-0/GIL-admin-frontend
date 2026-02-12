import { ChatMessage } from "./components/chat-message/ChatMessage"

type Sender = "customer" | "ai" | "agent"

type Message = {
	id: string
	sender: Sender
	text: string
	at: string // "14:32"
}

type ChatMessagesProps = {
	contactName: string
	messages: Message[]
}

export function ChatMessages({ messages, contactName }: ChatMessagesProps) {
	return (
		<div className="flex-1 overflow-auto p-3">
			<div className="flex flex-col gap-3">
				{messages.map((m) => <ChatMessage key={m.id} sender={m.sender} at={m.at} text={m.text} contactName={contactName} />)}
			</div>
		</div>
	)
}