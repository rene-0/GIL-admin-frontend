import { ChatHeaderButtons } from "./components/chat-header-buttons/ChatHeaderButtons"
import { ContactInfo } from "./components/contact-info/ContactInfo"

type ChatHeaderProps = {
	chatMode: "AI" | "HUMAN"
	contactName: string
	contactPhone: string
	toggleMode: (mode: "AI" | "HUMAN") => void
}

export function ChatHeader({ chatMode, contactName, contactPhone, toggleMode }: ChatHeaderProps) {
	return (
		<div className="border-b border-zinc-800 p-3">
			<div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
				<ContactInfo chatMode={chatMode} contactName={contactName} contactPhone={contactPhone} />
				<ChatHeaderButtons chatMode={chatMode} toggleMode={toggleMode} />
			</div>
		</div>
	)
}