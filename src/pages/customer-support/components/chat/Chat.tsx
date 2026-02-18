import { ChatHeader } from "./chat-header/ChatHeader"
import { ChatMessageInput } from "./chat-message-input/ChatMessageInput"
import { ChatMessages } from "./chat-messages/ChatMessages"

export function Chat() {
	return (
		<>
			<ChatHeader />
			<ChatMessages />
			<ChatMessageInput />
		</>
	)
}