import { useContext } from "react"
import { ChatContext } from "../../../context/chat/ChatContext"
import { ChatMessage } from "./components/chat-message/ChatMessage"

export function ChatMessages() {
	const { states: { messages, selectedContact } } = useContext(ChatContext)

	return (
		<div className="flex-1 overflow-auto p-3">
			<div className="flex flex-col gap-3">
				{messages.map((message) => (
					<ChatMessage
						key={message.id}
						sender={message.sender}
						at={message.createdAt}
						text={message.content}
						contactName={selectedContact?.name || ''}
					/>
				))}
			</div>
		</div>
	)
}