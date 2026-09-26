export type Message = CustomerMessage | AIMessage | AgentMessage | AutomaticMessage
interface BaseMessage {
  id: string
  content: string
  type: string
  from: string
  contactId: string
  conversationId: string
  transcription: string | null
  transcriptionStatus: 'pending' | 'completed' | 'unintelligible' | 'failed' | null
  mediaUrl: string | null
  mediaId: string | null
  mediaMimeType: string | null
  createdAt: string
  updatedAt: string
}

interface CustomerMessage extends BaseMessage {
  sender: 'customer'
  adminId: null
}

interface AIMessage extends BaseMessage {
  sender: 'ai'
  adminId: null
}

interface AgentMessage extends BaseMessage {
  sender: 'agent'
  adminId: string
}

interface AutomaticMessage extends BaseMessage {
  sender: 'automatic-schedule-reply' | 'automatic-message-type-reply' | 'automatic-unintelligible-audio-reply'
  adminId: null
}
