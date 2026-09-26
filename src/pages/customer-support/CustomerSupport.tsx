import { useContext, useState } from 'react'
import { Chat } from './components/chat/Chat'
import { Conversations } from './components/conversations/Conversations'
import { ConversationContext } from './context/conversation/ConversationContext'

export function ChatPage() {
  const {
    states: { selectedConversation },
  } = useContext(ConversationContext)
  const [orderConversationId, setOrderConversationId] = useState<string>()
  const isOrderDrawerOpen = !!selectedConversation?.id && orderConversationId === selectedConversation.id

  const openOrderDrawer = () => {
    if (!selectedConversation?.contact?.id) {
      return
    }
    setOrderConversationId(selectedConversation.id)
  }

  const onCloseOrderDrawer = () => {
    setOrderConversationId(undefined)
  }

  return (
    <main className="relative flex min-h-0 min-w-0 flex-1 overflow-hidden  text-zinc-100 md:p-0">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.10),transparent_30%)]" />
      <div className="relative z-10 flex min-h-0 w-full gap-4">
        <div className={`${selectedConversation?.id ? 'hidden md:flex' : 'flex'} min-h-0 min-w-0 flex-1 md:flex-none`}>
          <Conversations />
        </div>
        {selectedConversation?.id && (
          <div className="relative flex min-h-0 min-w-0 flex-1">
            <Chat
              key={selectedConversation.id}
              onOpenOrderDrawer={openOrderDrawer}
              onCloseOrderDrawer={onCloseOrderDrawer}
              isOrderDrawerOpen={isOrderDrawerOpen}
            />
          </div>
        )}
      </div>
    </main>
  )
}
