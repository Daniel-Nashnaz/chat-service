import { Message } from "../entities/message.entity"

export class MessageResponseDto {
  ok: boolean
  message: Message
}
