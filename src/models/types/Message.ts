export type Message = {
  id: string
  sender: "customer" | "ai" | "agent"
  text: string
  at: string // "14:32"
}
