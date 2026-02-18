export type Contact = {
  id: string
  name: string
  phone: string
  lastMessage: string
  lastMessageAt: string
  unread: number
  mode: "AI" | "HUMAN"
}
