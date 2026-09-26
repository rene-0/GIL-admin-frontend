import { X } from 'lucide-react'
import { useContext } from 'react'
import Markdown from 'react-markdown'
import { AxiosHttpClient } from '../../../../helpers/axios-http-client'
import { ConversationContext } from '../../context/conversation/ConversationContext'

const conversationModeStyles = {
  ai: 'border-sky-500/20 bg-sky-500/8 text-sky-300',
  agent: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
}

export function Conversations() {
  const {
    selectConversation,
    updateConversation,
    states: { selectedConversation, conversations },
  } = useContext(ConversationContext)

  async function closeConversation(event: React.MouseEvent<HTMLSpanElement, MouseEvent>, conversationId: string) {
    try {
      event.stopPropagation() // Prevent triggering conversation selection
      await AxiosHttpClient.request({
        url: `/conversations/${conversationId}`,
        method: 'PUT',
        data: { status: 'closed' },
      })
      updateConversation(conversationId, { status: 'closed' })
    } catch (error) {
      console.error('Error taking control of the conversation:', error)
    }
  }

  return (
    <aside className="flex h-full min-h-0 w-full flex-col overflow-hidden border-white/5 bg-white/3 backdrop-blur-xl md:w-72 min-[90rem]:w-80 md:rounded-3xl md:border">
      <div className="border-b border-white/5 p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold tracking-wide">Conversas</h2>
          <span className="rounded-full border border-white/10 bg-white/3 px-2.5 py-1 text-xs text-zinc-400">{conversations.length}</span>
        </div>
        <input
          placeholder="Buscar conversa..."
          className="mt-4 h-11 w-full rounded-2xl border border-white/5 bg-black/20 px-4 text-sm outline-none transition-all placeholder:text-zinc-500 focus:border-sky-500/30 focus:bg-black/30"
        />
      </div>
      <div className="flex-1 overflow-y-auto p-3">
        <div className="flex flex-col gap-2">
          {conversations.map((conversation) => {
            const active = conversation.id === selectedConversation?.id
            const formattedDate = conversation?.message?.createdAt
              ? new Date(conversation?.message?.createdAt).toLocaleDateString('pt-BR', {
                  day: 'numeric',
                  month: 'numeric',
                  year: 'numeric',
                  hour: 'numeric',
                  minute: 'numeric',
                })
              : new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric' })
            const conversationMode = conversation.mode === 'ai' ? 'IA' : 'Atendimento humano'
            return (
              <button
                key={'conversation ' + conversation.id}
                className={`cursor-pointer group rounded-2xl border p-3 text-left transition-all duration-200 ${active ? `border-sky-500/20 bg-sky-500/8 shadow-[0_0_0_1px_rgba(56,189,248,0.10)]` : `border-transparent bg-white/3 hover:bg-white/5 hover:border-white/10`}`}
                onClick={() => selectConversation(conversation.id)}
              >
                <div className="flex flex-col">
                  <div className="flex gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-500/15 text-sm font-semibold text-sky-300">
                      {conversation.contact.name[0].toUpperCase()}
                    </div>
                    <div className="flex flex-wrap items-start justify-between w-full">
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium">{conversation.contact.name}</div>
                        <span className="truncate text-xs text-zinc-500">{formattedDate}</span>
                        <div className="truncate text-xs text-zinc-500">{conversation.contact.phoneNumber}</div>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-zinc-500" onClick={(event) => closeConversation(event, conversation.id)}>
                          <X size={14} />
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mt-3 wrap-break-word line-clamp-2 text-sm text-zinc-400">
                      <Markdown>{conversation?.message?.content}</Markdown>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <span className={`rounded-full border py-1 px-2 text-[11px] transition-colors ${conversationModeStyles[conversation.mode]}`}>
                        {conversationMode}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </aside>
  )
}
