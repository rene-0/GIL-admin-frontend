export type Message = CustomerMessage | AIMessage | AgentMessage

type CustomerMessage = {
  id: string
  content: string
  type: string
  from: string
  sender: "customer"
  contactId: string
  adminId: null
  createdAt: string
  updatedAt: string
}

type AIMessage = {
  id: string
  content: string
  type: string
  from: string
  sender: "ai"
  contactId: string
  adminId: null
  createdAt: string
  updatedAt: string
}

type AgentMessage = {
  id: string
  content: string
  type: string
  from: string
  sender: "agent"
  contactId: string
  adminId: string
  createdAt: string
  updatedAt: string
}
