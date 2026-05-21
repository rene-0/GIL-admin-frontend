import { Contact } from "./Contact"
import { Message } from "./Message"

export type Conversation = {
  id: string
  contactId: string
  adminId: string | null
  status: string
  mode: "ai" | "agent"
  createdAt: string
  updatedAt: string
  contact: Contact
  message?: Message
}
