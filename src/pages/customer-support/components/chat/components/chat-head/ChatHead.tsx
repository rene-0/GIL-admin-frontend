import { ArrowLeft } from 'lucide-react'
import { useContext } from 'react'
import { ConversationContext } from '../../../../context/conversation/ConversationContext'
import { ChatHeadActions } from './ChatHeadActions'

type ChatHeadProps = {
  onOpenOrderDrawer: () => void
  onCloseOrderDrawer: () => void
}

export function ChatHead({ onOpenOrderDrawer, onCloseOrderDrawer }: ChatHeadProps) {
  const {
    states: { selectedConversation },
    deselectConversation,
  } = useContext(ConversationContext)
  const isAiMode = selectedConversation?.mode === 'ai'

  return (
    <header className="relative z-10 shrink-0 border-b border-white/5 bg-black/20 px-2 py-2 backdrop-blur-xl md:px-5 md:py-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 flex-1 items-center gap-2 md:gap-3">
          <button
            type="button"
            aria-label="Voltar para conversas"
            onClick={() => {
              onCloseOrderDrawer()
              deselectConversation()
            }}
            className="rounded-xl p-2 text-zinc-300 hover:bg-white/10 md:hidden"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 font-semibold text-sky-300 md:h-12 md:w-12 md:rounded-2xl">
            {selectedConversation?.contact.name[0].toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="truncate font-medium">{selectedConversation?.contact.name}</h1>
              <div className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>
            <p className="truncate text-xs text-zinc-500 md:text-sm">{isAiMode ? 'IA ativa' : 'Atendimento humano'}</p>
          </div>
        </div>
        <ChatHeadActions onOpenOrderDrawer={onOpenOrderDrawer} />
      </div>
    </header>
  )
}
