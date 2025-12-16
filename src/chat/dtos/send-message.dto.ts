import { IsString, IsNotEmpty, IsIn } from "class-validator"

export class SendMessageDto {
  @IsString()
  @IsNotEmpty({ message: "conversationId is required" })
  conversationId: string

  @IsString()
  @IsNotEmpty({ message: "sender is required" })
  @IsIn(["user", "agent"], {
    message: "sender must be either 'user' or 'agent'",
  })
  sender: "user" | "agent"

  @IsString()
  @IsNotEmpty({ message: "message is required" })
  message: string
}
