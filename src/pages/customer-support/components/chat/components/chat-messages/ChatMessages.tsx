import { useCallback, useContext, useEffect, useRef, useState } from 'react'
import { AxiosHttpClient } from '../../../../../../helpers/axios-http-client'
import { Message } from '../../../../../../models/types/Message'
import { ConversationContext } from '../../../../context/conversation/ConversationContext'
import { socket } from '../../../../context/web-socket/WebSocketProvider'
import { SenderWrapper } from './components/SenderWrapper'
import { ChatMessage } from './components/chat-message/ChatMessage'

const messageLimit = 10

export function ChatMessages() {
  const { states: { selectedConversation } } = useContext(ConversationContext)
  const conversationId = selectedConversation?.id
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const loadingRef = useRef(false)
  const hasMoreRef = useRef(true)
  const offsetRef = useRef(0)

  const loadMoreMessages = useCallback(async () => {
    const container = scrollContainerRef.current
    if (!conversationId || !container || loadingRef.current || !hasMoreRef.current) return

    loadingRef.current = true
    setIsLoading(true)
    const offset = offsetRef.current
    const oldHeight = container.scrollHeight
    const oldTop = container.scrollTop

    try {
      const olderMessages = await AxiosHttpClient.request<Message[]>({
        method: 'GET',
        url: '/messages',
        params: { conversationId, offset, limit: messageLimit },
      })

      offsetRef.current += olderMessages.length
      hasMoreRef.current = olderMessages.length === messageLimit
      setMessages((current) => offset === 0 ? olderMessages : [...olderMessages, ...current])

      requestAnimationFrame(() => {
        if (offset === 0) {
          container.scrollTop = container.scrollHeight
        } else {
          container.scrollTop = oldTop + container.scrollHeight - oldHeight
        }
        loadingRef.current = false
        setIsLoading(false)
      })
    } catch (error) {
      console.error('Failed to load messages', error)
      hasMoreRef.current = false
      loadingRef.current = false
      setIsLoading(false)
    }
  }, [conversationId])

  useEffect(() => {
    void loadMoreMessages()
  }, [loadMoreMessages])

  useEffect(() => {
    const container = scrollContainerRef.current
    if (messages.length && !isLoading && container && container.scrollHeight <= container.clientHeight && hasMoreRef.current) {
      void loadMoreMessages()
    }
  }, [messages, isLoading, loadMoreMessages])

  useEffect(() => {
    const addMessage = (message: Message) => {
      if (message.conversationId !== conversationId) return
      const container = scrollContainerRef.current
      const nearBottom = !!container && container.scrollHeight - container.scrollTop - container.clientHeight < 80
      setMessages((current) => current.some((item) => item.id === message.id) ? current : [...current, message])
      if (nearBottom) requestAnimationFrame(() => { if (container) container.scrollTop = container.scrollHeight })
    }
    socket.on('new-message', addMessage)
    return () => { socket.off('new-message', addMessage) }
  }, [conversationId])

  return (
    <div
      ref={scrollContainerRef}
      onScroll={(event) => {
        if (event.currentTarget.scrollTop < 80) void loadMoreMessages()
      }}
      className="min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain bg-[radial-gradient(circle_at_top,rgba(56,189,248,.08),transparent_30%)] px-3 py-4 sm:px-6 sm:py-6"
    >
      <div className="mx-auto flex min-w-0 flex-col gap-5">
        {isLoading && <span className="text-center text-xs text-zinc-500">Carregando mensagens...</span>}
        {messages.map((message) => (
          <SenderWrapper key={message.id} createdAt={message.createdAt} sender={message.sender} contactName={selectedConversation?.contact.name || 'Cliente'}>
            <ChatMessage content={message.content} type={message.type} mediaId={message.mediaId} transcription={message.transcription} />
          </SenderWrapper>
        ))}
      </div>
    </div>
  )
}
