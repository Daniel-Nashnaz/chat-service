import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from "@nestjs/common"
import { Response } from "express"

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse<Response>()

    let status = HttpStatus.INTERNAL_SERVER_ERROR
    let message = "Internal server error"

    if (exception instanceof HttpException) {
      status = exception.getStatus()
      const exceptionResponse = exception.getResponse()

      // Handle validation errors
      if (typeof exceptionResponse === "object" && "message" in exceptionResponse) {
        const messages = (exceptionResponse as any).message
        message = Array.isArray(messages) ? messages[0] : messages
      } else {
        message = exception.message
      }
    }

    response.status(status).json({
      ok: false,
      error: message,
    })
  }
}
