import { Controller, Post, Body, HttpCode, HttpStatus } from "@nestjs/common"
import { ChatService } from "./chat.service"
import { SendMessageDto } from "./dtos/send-message.dto"
import { MessageResponseDto } from "./dtos/message-response.dto"
@Controller("chat")
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post("send")
  @HttpCode(HttpStatus.CREATED)
  async sendMessage(@Body() sendMessageDto: SendMessageDto): Promise<MessageResponseDto> {
    const message = await this.chatService.saveMessage(sendMessageDto)

    return {
      ok: true,
      message,
    }
  }
}
