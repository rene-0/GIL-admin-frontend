import { useContext, useState } from "react"
import { Chat } from "./components/chat/Chat"
import { Conversations } from "./components/conversations/Conversations"
import { ConversationContext } from "./context/conversation/ConversationContext"

export function ChatPage() {
  const { states: { selectedConversation } } = useContext(ConversationContext)
  const [isOrderDrawerOpen, setIsOrderDrawerOpen] = useState(false)

  const openOrderDrawer = () => {
    if (!selectedConversation?.contact?.id) {
      return
    }
    setIsOrderDrawerOpen(true)
  }

  const onCloseOrderDrawer = () => {
    setIsOrderDrawerOpen(false)
  }

  return (
    <main className="flex-1 flex h-screen text-zinc-100 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.10),transparent_30%)]" />
      <div className="relative z-10 flex w-full gap-4 transition-all duration-300 ease-in-out">
        <Conversations collapsed={isOrderDrawerOpen} />
        {selectedConversation?.id && (
          <Chat
            key={selectedConversation.id}
            onOpenOrderDrawer={openOrderDrawer}
            onCloseOrderDrawer={onCloseOrderDrawer}
            isOrderDrawerOpen={isOrderDrawerOpen}
          />
        )}
      </div>
    </main>
  )
}