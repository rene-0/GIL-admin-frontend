import { ChatOrderDrawer } from "./ChatOrderDrawer"
import { ChatHead } from "./components/chat-head/ChatHead"
import { ChatInput } from "./components/chat-input/ChatInput"
import { ChatMessages } from "./components/chat-messages/ChatMessages"

type ChatProps = {
	onOpenOrderDrawer: () => void
	onCloseOrderDrawer: () => void
	isOrderDrawerOpen: boolean
}

export function Chat({ onOpenOrderDrawer, onCloseOrderDrawer, isOrderDrawerOpen }: ChatProps) {
	return (
		<>
			<section className="flex-1 min-w-0 rounded-3xl border border-white/5 bg-white/3 backdrop-blur-xl flex flex-col transition-all duration-300 ease-in-out">
				<ChatHead onOpenOrderDrawer={onOpenOrderDrawer} />
				<ChatMessages />
				<ChatInput />
			</section>
			<ChatOrderDrawer open={isOrderDrawerOpen} onClose={onCloseOrderDrawer} />
		</>
	)
}