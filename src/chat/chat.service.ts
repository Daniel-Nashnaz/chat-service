import { Injectable } from "@nestjs/common"
import { v4 as uuidv4 } from "uuid"
import { Message } from "./entities/message.entity"
import { SendMessageDto } from "./dtos/send-message.dto"

@Injectable()
export class ChatService {
  private messages: Message[] = []

  /**
   * Save a new message to the conversation
   * @param sendMessageDto - Message data to save
   * @returns The saved message with metadata
   */
  async saveMessage(sendMessageDto: SendMessageDto): Promise<Message> {
    const message: Message = {
      id: uuidv4(),
      conversationId: sendMessageDto.conversationId,
      sender: sendMessageDto.sender,
      message: sendMessageDto.message,
      createdAt: new Date().toISOString(),
    }

    this.messages.push(message)

    return message
  }

  /**
   * Get all messages for a conversation
   * @param conversationId - The conversation ID
   * @returns Array of messages
   */
  async getMessagesByConversation(conversationId: string): Promise<Message[]> {
    return this.messages.filter((msg) => msg.conversationId === conversationId)
  }

  /**
   * Get all messages
   * @returns All stored messages
   */
  async getAllMessages(): Promise<Message[]> {
    return this.messages
  }
}
