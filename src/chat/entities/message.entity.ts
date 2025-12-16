export class Message {
  id: string
  conversationId: string
  sender: "user" | "agent"
  message: string
  createdAt: string
}
