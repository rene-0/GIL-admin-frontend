import { ChatOrderDrawer } from './ChatOrderDrawer'
import { ChatHead } from './components/chat-head/ChatHead'
import { ChatInput } from './components/chat-input/ChatInput'
import { ChatMessages } from './components/chat-messages/ChatMessages'

type ChatProps = {
  onOpenOrderDrawer: () => void
  onCloseOrderDrawer: () => void
  isOrderDrawerOpen: boolean
}

export function Chat({ onOpenOrderDrawer, onCloseOrderDrawer, isOrderDrawerOpen }: ChatProps) {
  return (
    <>
      <section className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden border-white/5 bg-white/3 backdrop-blur-xl md:rounded-3xl md:border">
        <ChatHead onOpenOrderDrawer={onOpenOrderDrawer} onCloseOrderDrawer={onCloseOrderDrawer} />
        <ChatMessages />
        <ChatInput />
      </section>
      <ChatOrderDrawer open={isOrderDrawerOpen} onClose={onCloseOrderDrawer} />
    </>
  )
}
