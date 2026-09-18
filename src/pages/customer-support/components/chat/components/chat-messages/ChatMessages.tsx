import { useCallback, useContext, useEffect, useRef, useState } from 'react'
import { AxiosHttpClient } from '../../../../../../helpers/axios-http-client'
import { Message } from '../../../../../../models/types/Message'
import { ConversationContext } from '../../../../context/conversation/ConversationContext'
import { socket } from '../../../../context/web-socket/WebSocketProvider'
import { SenderWrapper } from './components/SenderWrapper'
import { ChatMessage } from './components/chat-message/ChatMessage'

const messageLimit = 10
export function ChatMessages() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoadingMessages, setIsLoadingMessages] = useState(false)
  const [hasMoreMessages, setHasMoreMessages] = useState(true)
  const [messageOffset, setMessageOffset] = useState(0)

  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const topRef = useRef<HTMLDivElement>(null)

  const {
    states: { selectedConversation },
  } = useContext(ConversationContext)

  const scrollToBottom = () => {
    const container = scrollContainerRef.current

    if (!container) {
      return
    }

    container.scrollTop = container.scrollHeight
  }

  const isNearBottom = () => {
    const container = scrollContainerRef.current

    if (!container) {
      return false
    }

    const threshold = container.scrollHeight * 0.2 // 20% of the total scroll height
    return container.scrollHeight - container.scrollTop - container.clientHeight < threshold
  }

  const loadMessages = async (conversationId: string, offset: number = 0) => {
    try {
      if (isLoadingMessages) {
        return
      }

      const container = scrollContainerRef.current

      if (!container) {
        return
      }

      setIsLoadingMessages(true)

      const oldHeight = container.scrollHeight

      const messages = await AxiosHttpClient.request<Message[]>({
        method: 'GET',
        url: `/messages`,
        params: { conversationId, offset, limit: messageLimit },
      })

      if (offset === 0) {
        setMessages(messages)
        setMessageOffset(messageLimit)
        requestAnimationFrame(scrollToBottom)
      } else {
        setMessages((prev) => [...messages, ...prev])
        setMessageOffset((prev) => prev + messageLimit)
        requestAnimationFrame(() => {
          const newHeight = container.scrollHeight
          container.scrollTop += newHeight - oldHeight
          setIsLoadingMessages(false)
        })
      }

      setHasMoreMessages(messages.length === messageLimit)
    } catch (error) {
      console.error('Failed to load messages for contact', selectedConversation, error)
      setMessages([])
      setHasMoreMessages(false)
    } finally {
      setIsLoadingMessages(false)
    }
  }

  const loadMoreMessages = async () => {
    if (!selectedConversation?.id || isLoadingMessages || !hasMoreMessages) {
      return
    }
    loadMessages(selectedConversation?.id, messageOffset)
  }

  const addMessage = useCallback((message: Message) => {
    if (selectedConversation?.id !== message.conversationId) {
      return
    }
    const shouldScroll = isNearBottom()
    setMessages((oldMessages) => [...oldMessages, message])
    requestAnimationFrame(() => {
      if (shouldScroll) {
        scrollToBottom()
      }
    })
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadMoreMessages()
        }
      },
      {
        root: scrollContainerRef.current,
        threshold: 0,
      },
    )

    if (topRef.current) {
      observer.observe(topRef.current)
    }

    return () => observer.disconnect()
  }, [messages])

  useEffect(() => {
    socket.on('new-message', addMessage)
    return () => {
      socket.off('new-message', addMessage)
    }
  }, [addMessage])

  return (
    <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-6 py-6 bg-[radial-gradient(circle_at_top,rgba(56,189,248,.08),transparent_30%)]">
      <div className="mx-auto flex flex-col gap-5">
        <div ref={topRef} />
        {messages.map((message) => (
          <SenderWrapper createdAt={message.createdAt} sender={message.sender} contactName={selectedConversation?.contact.name || 'Cliente'}>
            <ChatMessage content={message.content} type={message.type} mediaId={message.mediaId} transcription={message.transcription} />
          </SenderWrapper>
        ))}
      </div>
    </div>
  )
}
