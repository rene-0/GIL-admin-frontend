import { useContext, useState } from 'react'
import { AxiosHttpClient } from '../../../../../../helpers/axios-http-client'
import { ConversationContext } from '../../../../context/conversation/ConversationContext'

export function ChatInput() {
  const [message, setMessage] = useState('')
  const {
    states: { selectedConversation },
  } = useContext(ConversationContext)
  const isAiMode = selectedConversation?.mode === 'ai'

  const sendMessage = async () => {
    try {
      if (!message.trim()) {
        return
      }
      if (!selectedConversation?.id) {
        return
      }
      await AxiosHttpClient.request({
        url: '/messages',
        method: 'POST',
        data: {
          content: message,
          conversationId: selectedConversation.id,
        },
      })
      setMessage('')
    } catch (error) {
      console.error('Error sending message:', error)
    }
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      sendMessage()
    }
  }

  return (
    <footer className="shrink-0 px-2 pb-1">
      <div className="flex items-end gap-2 rounded-2xl border border-white/10 bg-white/3 p-1.5 backdrop-blur-xl md:gap-3 md:rounded-3xl md:p-3">
        <textarea
          rows={1}
          placeholder="Digite uma mensagem..."
          className="min-h-9 min-w-0 max-h-28 flex-1 resize-none bg-transparent px-2 py-1.5 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 disabled:cursor-not-allowed md:min-h-11 md:max-h-40 md:py-2"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isAiMode}
        />
        <button
          disabled={isAiMode}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-white shadow-lg shadow-sky-500/20 transition-all hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-sky-800/50 md:h-11 md:w-11 md:rounded-2xl"
          onClick={sendMessage}
        >
          →
        </button>
      </div>
    </footer>
  )
}
