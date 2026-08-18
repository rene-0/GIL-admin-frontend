export type Message = CustomerMessage | AIMessage | AgentMessage

interface BaseMessage {
  id: string
  content: string
  type: string
  from: string
  contactId: string
  conversationId: string
  createdAt: string
  updatedAt: string
}

interface CustomerMessage extends BaseMessage {
  sender: "customer"
  adminId: null
}

interface AIMessage extends BaseMessage {
  sender: "ai" | "automatic-schedule-reply" | "automatic-message-type-reply"
  adminId: null
}

interface AgentMessage extends BaseMessage {
  sender: "agent"
  adminId: string
}
