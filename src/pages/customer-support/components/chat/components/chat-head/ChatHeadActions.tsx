import { MoreVertical, Package } from 'lucide-react'
import { useContext, useRef, useState } from 'react'
import { AxiosHttpClient } from '../../../../../../helpers/axios-http-client'
import { ConversationContext } from '../../../../context/conversation/ConversationContext'

const selectedButtonStyle = 'bg-sky-500 shadow-sky-500/20 hover:bg-sky-400 font-medium text-white shadow-lg'
const unselectedButtonStyle = 'border border-white/5 bg-white/3 text-zinc-300 hover:bg-white/6'

type ChatHeadActionsProps = {
  onOpenOrderDrawer: () => void
}

export function ChatHeadActions({ onOpenOrderDrawer }: ChatHeadActionsProps) {
  const {
    states: { selectedConversation },
    updateConversation,
  } = useContext(ConversationContext)
  const [shake, setShake] = useState(false)
  const mobileMenuRef = useRef<HTMLDetailsElement>(null)
  const isAiMode = selectedConversation?.mode === 'ai'

  const openOrderDrawerWrapper = () => {
    if (isAiMode) {
      handleError()
      return
    }
    onOpenOrderDrawer()
  }

  const handleError = () => {
    setShake(false)

    requestAnimationFrame(() => {
      setShake(true)
    })

    setTimeout(() => {
      setShake(false)
    }, 400)
  }

  const handleTakeControl = async () => {
    if (!isAiMode) {
      return
    }
    try {
      await AxiosHttpClient.request({
        url: `/conversations/${selectedConversation?.id}`,
        method: 'PUT',
        data: { mode: 'agent' },
      })
      updateConversation(selectedConversation!.id, { mode: 'agent' })
    } catch (error) {
      console.error('Error taking control of the conversation:', error)
    }
  }

  return (
    <>
      <details ref={mobileMenuRef} className="relative shrink-0 min-[1330px]:hidden">
        <summary
          aria-label="Opções da conversa"
          className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-xl text-zinc-300 hover:bg-white/10 [&::-webkit-details-marker]:hidden"
        >
          <MoreVertical size={20} />
        </summary>
        <div className="absolute right-0 top-full z-30 mt-2 flex w-56 flex-col gap-1 rounded-2xl border border-white/10 bg-[#181a1f] p-2 shadow-2xl">
          <button
            type="button"
            disabled={!isAiMode}
            onClick={() => {
              mobileMenuRef.current!.open = false
              void handleTakeControl()
            }}
            className="rounded-xl px-3 py-2 text-left text-sm text-zinc-200 hover:bg-white/10 disabled:opacity-50"
          >
            {isAiMode ? 'Assumir atendimento' : 'Atendente ativo'}
          </button>
          <span className="rounded-xl px-3 py-2 text-sm text-zinc-400">{isAiMode ? 'IA ativa' : 'IA inativa'}</span>
          <button
            type="button"
            disabled={isAiMode}
            onClick={() => {
              mobileMenuRef.current!.open = false
              openOrderDrawerWrapper()
            }}
            className="rounded-xl px-3 py-2 text-left text-sm text-zinc-200 hover:bg-white/10 disabled:opacity-50"
          >
            Criar pedido
          </button>
        </div>
      </details>
      <div className="hidden items-center gap-2 min-[1330px]:flex">
        <button
          className={`transition-colors ${shake ? 'animate-shake' : ''} cursor-pointer rounded-2xl px-4 py-2 text-sm ${isAiMode ? unselectedButtonStyle : selectedButtonStyle} `}
          onClick={handleTakeControl}
        >
          {isAiMode ? 'Assumir atendimento' : 'Atendente ativo'}
        </button>
        <button
          disabled={!isAiMode}
          className={`cursor-pointer rounded-2xl px-4 py-2 text-sm transition-colors ${isAiMode ? selectedButtonStyle : unselectedButtonStyle} disabled:cursor-not-allowed disabled:opacity-50`}
        >
          {isAiMode ? 'IA ativa' : 'IA inativa'}
        </button>
        <button
          onClick={openOrderDrawerWrapper}
          disabled={isAiMode}
          className="cursor-pointer rounded-2xl px-4 py-2 text-sm border border-white/5 bg-[#181a1f] text-zinc-200 hover:bg-[#1d2026] transition flex items-center gap-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Package size={16} />
          Criar pedido
        </button>
      </div>
    </>
  )
}
