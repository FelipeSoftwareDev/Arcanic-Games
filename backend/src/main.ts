import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

/**
 * 🎓 Bootstrap Function
 * 
 * This is the ENTRY POINT of the NestJS application.
 * It creates and configures the NestJS app, then starts the server.
 */
async function bootstrap() {
  /**
   * 🎓 NestFactory.create()
   * 
   * Creates a NestJS application instance.
   * This initializes all modules, controllers, and providers.
   */
  const app = await NestFactory.create(AppModule);

  /**
   * 🎓 Enable CORS
   * 
   * CORS = Cross-Origin Resource Sharing
   * Allows the frontend (running on port 5173) to connect to backend (port 3001)
   * 
   * Without this, browsers would block requests between different ports!
   */
  app.enableCors({
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    credentials: true,
  });

  /**
   * 🎓 Global Validation Pipe
   * 
   * Automatically validates ALL incoming requests against DTOs.
   * No need to add @UsePipes() to every controller!
   * 
   * whitelist: true = strips properties not in DTO
   * forbidNonWhitelisted: true = throws error if extra properties sent
   * transform: true = auto-converts types (e.g., string "123" → number 123)
   */
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  /**
   * 🎓 Start Server
   * 
   * Reads PORT from .env file, defaults to 3001 if not set.
   * Server will listen for HTTP requests on this port.
   */
  const port = process.env.PORT || 3001;
  await app.listen(port);

  console.log(`🚀 Server is running on http://localhost:${port}`);
  console.log(`📚 API Endpoints:`);
  console.log(`   POST http://localhost:${port}/auth/register`);
  console.log(`   POST http://localhost:${port}/auth/login`);
}

bootstrap();
