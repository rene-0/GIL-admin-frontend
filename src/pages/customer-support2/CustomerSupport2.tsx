import { useContext } from "react"
import { ChatContext } from "../customer-support/context/chat/ChatContext"
import { Chat } from "./components/chat/Chat"
import { Conversations } from "./components/conversations/Conversations"

export function ChatPage2() {
  const { states: { selectedConversation } } = useContext(ChatContext)
  return (
    <main className="flex-1 flex h-screen text-zinc-100 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.10),transparent_30%)]" />
      <div className="relative z-10 flex w-full gap-4">
        <Conversations />
        {selectedConversation?.id && <Chat />}
      </div>
    </main>
  )
}