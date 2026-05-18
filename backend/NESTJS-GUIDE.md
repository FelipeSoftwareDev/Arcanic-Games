# 🎓 NestJS Concepts Guide

## 📚 Table of Contents
1. [What is NestJS?](#what-is-nestjs)
2. [Core Concepts](#core-concepts)
3. [Dependency Injection](#dependency-injection)
4. [Decorators](#decorators)
5. [Project Structure](#project-structure)
6. [Common Patterns](#common-patterns)

---

## What is NestJS?

**NestJS** is a progressive Node.js framework for building efficient, reliable, and scalable server-side applications. It uses **TypeScript** by default and combines elements from:

- **Object-Oriented Programming (OOP)**
- **Functional Programming (FP)**
- **Functional Reactive Programming (FRP)**

### Why NestJS?

✅ **Architecture**: Enforces clean architecture patterns  
✅ **TypeScript**: Full type safety out of the box  
✅ **Modular**: Encourages code organization into modules  
✅ **Testable**: Built with testing in mind  
✅ **Scalable**: Easy to maintain as your app grows  
✅ **Documentation**: Excellent official docs and community

### NestJS vs Express

| Feature | Express | NestJS |
|---------|---------|--------|
| **Structure** | Minimal, flexible | Opinionated, structured |
| **TypeScript** | Optional | Built-in |
| **Dependency Injection** | Manual | Built-in |
| **Architecture** | You decide | MVC, Modules, Services |
| **Learning curve** | Easy | Moderate |
| **Best for** | Simple APIs, flexibility | Enterprise apps, teams |

---

## Core Concepts

### 1. Modules

**Modules** are the fundamental building blocks of a NestJS application. Each module encapsulates related functionality.

```typescript
// auth/auth.module.ts
import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
  controllers: [AuthController],  // HTTP request handlers
  providers: [AuthService],       // Business logic
  exports: [AuthService],          // Make AuthService available to other modules
})
export class AuthModule {}
```

**Explanation:**
- `@Module()` is a **decorator** that tells NestJS this class is a module
- `controllers`: Handle incoming HTTP requests
- `providers`: Services that contain business logic
- `exports`: Makes providers available to other modules that import this module

#### Root Module

Every NestJS app has a **root module** (usually `AppModule`):

```typescript
// app.module.ts
import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [AuthModule, UsersModule],  // Import other modules
})
export class AppModule {}
```

---

### 2. Controllers

**Controllers** handle incoming requests and return responses to the client. They are the **entry point** for your API.

```typescript
// auth/auth.controller.ts
import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')  // Route prefix: /auth
export class AuthController {
  // Dependency Injection: NestJS automatically provides AuthService
  constructor(private readonly authService: AuthService) {}

  @Post('register')  // POST /auth/register
  async register(@Body() body: { email: string; password: string }) {
    return this.authService.createAccount(body.email, body.password);
  }

  @Post('login')  // POST /auth/login
  async login(@Body() credentials: { email: string; password: string }) {
    return this.authService.login(credentials);
  }

  @Get('profile')  // GET /auth/profile
  @UseGuards(AuthGuard)  // Protect this route
  getProfile() {
    return { message: 'This is a protected route' };
  }
}
```

**Key Decorators:**
- `@Controller('path')`: Defines route prefix
- `@Get()`, `@Post()`, `@Put()`, `@Delete()`: HTTP method decorators
- `@Body()`: Extract request body
- `@Param('id')`: Extract URL parameter
- `@Query()`: Extract query parameters
- `@UseGuards()`: Apply middleware/guards

---

### 3. Services (Providers)

**Services** contain business logic. Controllers should be **thin** and delegate work to services.

```typescript
// auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

@Injectable()  // Tells NestJS this can be injected
export class AuthService {
  // In real app, you'd inject a database repository here
  private users = [];

  async createAccount(email: string, password: string) {
    // 1. Check if email exists
    const existingUser = this.users.find(u => u.email === email);
    if (existingUser) {
      throw new Error('Email already exists');
    }

    // 2. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Create user
    const user = { id: Date.now(), email, password: hashedPassword };
    this.users.push(user);

    // 4. Return user without password
    return { id: user.id, email: user.email };
  }

  async login(credentials: { email: string; password: string }) {
    // 1. Find user
    const user = this.users.find(u => u.email === credentials.email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // 2. Compare password
    const isValid = await bcrypt.compare(credentials.password, user.password);
    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // 3. Generate JWT (we'll add this later)
    return { message: 'Login successful' };
  }
}
```

**Why `@Injectable()`?**
- Marks the class as a **provider**
- Enables **dependency injection**
- NestJS will manage its lifecycle (singleton by default)

---

### 4. Entities (Database Models)

**Entities** represent database tables. We'll use **TypeORM** for database operations.

```typescript
// users/entities/user.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('users')  // Table name
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true })
  username: string;

  @Column()
  password: string;  // Hashed password

  @CreateDateColumn()
  createdAt: Date;
}
```

**TypeORM Decorators:**
- `@Entity()`: Marks class as a database table
- `@PrimaryGeneratedColumn()`: Auto-incrementing primary key
- `@Column()`: Database column
- `@CreateDateColumn()`: Automatically sets creation timestamp

---

### 5. Middleware & Guards

#### Middleware

Middleware functions execute **before** route handlers:

```typescript
// middleware/logger.middleware.ts
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
  }
}
```

#### Guards

Guards control **access** to routes (e.g., authentication checks):

```typescript
// guards/auth.guard.ts
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization?.split(' ')[1];

    if (!token) return false;

    try {
      const payload = this.jwtService.verify(token);
      request.user = payload;  // Attach user to request
      return true;
    } catch {
      return false;
    }
  }
}
```

---

## Dependency Injection

NestJS has a **powerful dependency injection (DI) system** that automatically manages class instances.

### How It Works

```typescript
// Without DI (manual instantiation - BAD)
class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();  // Tight coupling
  }
}

// With DI (NestJS way - GOOD)
@Controller('auth')
class AuthController {
  constructor(private readonly authService: AuthService) {}
  // NestJS automatically creates and injects AuthService instance
}
```

### Benefits

✅ **Loose coupling**: Easy to swap implementations  
✅ **Testability**: Can inject mock services for testing  
✅ **Single responsibility**: Classes don't create their dependencies  
✅ **Lifecycle management**: NestJS handles instance creation/destruction

### Example: Injecting a Database Repository

```typescript
// users/users.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)  // Inject User repository
    private usersRepository: Repository<User>,
  ) {}

  async findByEmail(email: string): Promise<User> {
    return this.usersRepository.findOne({ where: { email } });
  }

  async create(userData: Partial<User>): Promise<User> {
    const user = this.usersRepository.create(userData);
    return this.usersRepository.save(user);
  }
}
```

---

## Decorators

**Decorators** are special functions that add metadata to classes, methods, or parameters. NestJS heavily uses decorators.

### Class Decorators

```typescript
@Controller('users')     // Marks as controller
@Injectable()            // Marks as injectable provider
@Module({...})           // Marks as module
@Entity('users')         // Marks as database entity
```

### Method Decorators

```typescript
@Get()                   // HTTP GET request
@Post('register')        // HTTP POST to /register
@UseGuards(AuthGuard)    // Apply guard
@UsePipes(ValidationPipe)// Apply validation
```

### Parameter Decorators

```typescript
@Body()                  // Extract request body
@Param('id')             // Extract URL parameter
@Query('search')         // Extract query parameter
@Headers('authorization')// Extract header
@Req()                   // Entire request object
@Res()                   // Entire response object
```

### Example: Using Multiple Decorators

```typescript
@Controller('users')
export class UsersController {
  @Get(':id')
  @UseGuards(AuthGuard)
  async findOne(
    @Param('id') id: string,
    @Query('include') include: string,
  ) {
    return { id, include };
  }
  // GET /users/123?include=profile
  // Returns: { id: '123', include: 'profile' }
}
```

---

## Project Structure

```
backend/
├── src/
│   ├── auth/                    # Auth module
│   │   ├── dto/                 # Data Transfer Objects
│   │   │   ├── register.dto.ts  # Registration input validation
│   │   │   └── login.dto.ts     # Login input validation
│   │   ├── entities/            # Database entities
│   │   │   └── user.entity.ts
│   │   ├── guards/              # Auth guards
│   │   │   └── jwt-auth.guard.ts
│   │   ├── strategies/          # Passport strategies
│   │   │   └── jwt.strategy.ts
│   │   ├── auth.controller.ts   # HTTP handlers
│   │   ├── auth.service.ts      # Business logic
│   │   └── auth.module.ts       # Module definition
│   │
│   ├── users/                   # Users module
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   └── users.module.ts
│   │
│   ├── config/                  # Configuration
│   │   └── database.config.ts
│   │
│   ├── app.module.ts            # Root module
│   └── main.ts                  # Entry point
│
├── test/                        # E2E tests
├── .env                         # Environment variables
├── package.json
└── tsconfig.json
```

---

## Common Patterns

### 1. DTOs (Data Transfer Objects)

DTOs define the **shape of data** for requests/responses and enable **validation**.

```typescript
// auth/dto/register.dto.ts
import { IsEmail, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(3)
  username: string;

  @IsString()
  @MinLength(8)
  password: string;
}

// Use in controller
@Post('register')
@UsePipes(new ValidationPipe())
async register(@Body() registerDto: RegisterDto) {
  return this.authService.register(registerDto);
}
```

**Benefits:**
- Automatic validation
- Type safety
- Self-documenting API
- Reusable across controllers

### 2. Exception Filters

Handle errors consistently:

```typescript
throw new BadRequestException('Invalid email format');
throw new UnauthorizedException('Invalid credentials');
throw new NotFoundException('User not found');
throw new ConflictException('Email already exists');
```

NestJS automatically converts these to proper HTTP responses:

```json
{
  "statusCode": 400,
  "message": "Invalid email format",
  "error": "Bad Request"
}
```

### 3. Pipes

Transform or validate input data:

```typescript
@Get(':id')
async findOne(@Param('id', ParseIntPipe) id: number) {
  // ParseIntPipe converts string to number
  return this.usersService.findOne(id);
}
```

---

## Request Lifecycle

Understanding the **order** of execution in NestJS:

```
1. Incoming Request
   ↓
2. Middleware (e.g., logging, CORS)
   ↓
3. Guards (e.g., authentication check)
   ↓
4. Interceptors (before) (e.g., transform data)
   ↓
5. Pipes (e.g., validation, transformation)
   ↓
6. Controller Handler (your route function)
   ↓
7. Service (business logic)
   ↓
8. Interceptors (after)
   ↓
9. Exception Filters (if error occurred)
   ↓
10. Response
```

---

## Summary

**NestJS Core Principles:**

1. **Modules** organize code into cohesive units
2. **Controllers** handle HTTP requests (thin layer)
3. **Services** contain business logic (injected via DI)
4. **Entities** represent database tables
5. **Decorators** add metadata and behavior
6. **Dependency Injection** manages class instances automatically

**Development Flow:**

1. Create a **module** for each feature
2. Define **entities** for database tables
3. Create **services** with business logic
4. Build **controllers** for HTTP endpoints
5. Add **DTOs** for validation
6. Implement **guards** for authentication/authorization

---

**Next**: We'll put all these concepts into practice as we build the authentication system! 🚀
