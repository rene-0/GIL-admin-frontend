import { ChatHead } from "./components/chat-head/ChatHead"
import { ChatInput } from "./components/chat-input/ChatInput"
import { ChatMessages } from "./components/chat-messages/ChatMessages"

export function Chat() {
	return (
		<section className="flex-1 rounded-3xl border border-white/5 bg-white/3 backdrop-blur-xl overflow-hidden flex flex-col">
			<ChatHead />
			<ChatMessages />
			<ChatInput />
		</section>
	)
}