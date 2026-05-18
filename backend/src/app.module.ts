import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';

/**
 * 🎓 NESTJS CONCEPT: Root Module (AppModule)
 * 
 * Every NestJS application has ONE root module.
 * This is the entry point where all other modules are imported.
 * 
 * Think of it as the "main" function of your application.
 */

@Module({
  imports: [
    /**
     * 🎓 ConfigModule.forRoot()
     * 
     * Loads environment variables from .env file.
     * Makes them available via ConfigService.
     * 
     * isGlobal: true = ConfigService can be used anywhere without importing
     * 
     * This MUST be loaded first, before other modules that need env vars!
     */
    ConfigModule.forRoot({
      isGlobal: true,  // Makes ConfigService available everywhere
      envFilePath: '.env',  // Path to environment file
    }),

    /**
     * 🎓 TypeOrmModule.forRootAsync()
     * 
     * Configures the DATABASE CONNECTION.
     * 
     * WHY ASYNC?
     * - We need to wait for ConfigModule to load .env file
     * - Then we can read DATABASE_URL from ConfigService
     * 
     * HOW IT WORKS:
     * 1. Reads DATABASE_URL from .env
     * 2. Connects to Supabase PostgreSQL
     * 3. Scans src/**/*.entity.ts for entities
    * 4. Creates tables if they don't exist (synchronize: true)
     * 5. Makes Repository<Entity> available for injection
    */
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres' as const,
        url: configService.get<string>('DATABASE_URL'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: process.env.NODE_ENV === 'development',
        logging: process.env.NODE_ENV === 'development',
      }),
    }),

  /**
   * 🎓 FEATURE MODULES
   * 
   * Import all feature modules here.
   * Each module adds functionality to the application.
   */
  AuthModule,  // Handles /auth/register and /auth/login
  ],

  controllers: [AppController],  // Default controller (health check, etc.)
  providers: [AppService],  // Default service
})
export class AppModule { }
