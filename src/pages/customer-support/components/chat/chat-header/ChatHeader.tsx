import { ChatHeaderButtons } from "./components/chat-header-buttons/ChatHeaderButtons"
import { ContactInfo } from "./components/contact-info/ContactInfo"

export function ChatHeader() {
	return (
		<div className="border-b border-zinc-800 p-3">
			<div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
				<ContactInfo />
				<ChatHeaderButtons />
			</div>
		</div>
	)
}