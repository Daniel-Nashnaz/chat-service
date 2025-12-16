import { NestFactory } from "@nestjs/core"
import { ValidationPipe } from "@nestjs/common"
import { AppModule } from "./app.module"
import { AllExceptionsFilter } from "./common/filters/http-exception.filter"

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  // Enable validation globally
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    })
  )

  // Enable global exception filter
  app.useGlobalFilters(new AllExceptionsFilter())

  const PORT = process.env.PORT || 3000

  await app.listen(PORT)
  console.log(`Chat Service is running on http://localhost:${PORT}`)
}

bootstrap()
