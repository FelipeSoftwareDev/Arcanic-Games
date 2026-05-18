import { Controller, Post, Body, ValidationPipe, UsePipes, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

/**
 * 🎓 NESTJS CONCEPT: Controller
 * 
 * Controllers are the ENTRY POINT for HTTP requests.
 * They handle incoming requests and return responses.
 * 
 * GOLDEN RULE: Controllers should be THIN!
 * - Extract request data
 * - Call service methods
 * - Return response
 * 
 * Business logic belongs in SERVICES, not controllers!
 */

@Controller('auth')  // 👈 All routes start with /auth
export class AuthController {
    /**
     * 🎓 DEPENDENCY INJECTION
     * 
     * NestJS automatically creates an instance of AuthService
     * and injects it into this controller.
     * 
     * We DON'T do: this.authService = new AuthService()
     * NestJS's DI container handles this for us!
     */
    constructor(private readonly authService: AuthService) { }

    /**
     * 🎓 REGISTRATION ENDPOINT
     * 
     * Route: POST /auth/register
     * 
     * DECORATORS EXPLAINED:
     * 
     * @Post('register') - Handles HTTP POST to /auth/register
     * @UsePipes(ValidationPipe) - Validates request body against RegisterDto
     * @Body() - Extracts request body and validates it
     * 
     * REQUEST FLOW:
     * 1. Client sends POST request to /auth/register
     * 2. NestJS extracts request body
     * 3. ValidationPipe validates body against RegisterDto
     * 4. If valid, body is passed to this method
     * 5. Method calls authService.register()
     * 6. Service returns result
     * 7. NestJS sends HTTP response
     * 
     * ERROR HANDLING:
     * - If validation fails → 400 Bad Request (automatic)
     * - If email exists → 409 Conflict (thrown by service)
     * - If database error → 500 Internal Server Error
     */
    @Post('register')
    @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    /**
     * 🎓 ValidationPipe OPTIONS:
     * 
     * whitelist: true
     * - Strips properties not defined in RegisterDto
     * - Security: Prevents extra fields from being processed
     * 
     * forbidNonWhitelisted: true
     * - Throws error if extra properties are sent
     * - Helps catch client-side bugs
     * 
     * Example:
     * Request: { "email": "...", "username": "...", "password": "...", "isAdmin": true }
     * With whitelist: { "email": "...", "username": "...", "password": "..." }
     * With forbidNonWhitelisted: Error! "isAdmin" is not allowed
     */
    async register(@Body() registerDto: RegisterDto) {
        /**
         * 🎓 CONTROLLER SIMPLICITY
         * 
         * Notice how simple this controller is:
         * 1. Receive validated data
         * 2. Call service
         * 3. Return result
         * 
         * All the heavy lifting (validation, hashing, database) happens elsewhere!
         */
        return this.authService.register(registerDto);
    }

    /**
     * 🎓 LOGIN ENDPOINT
     * 
     * Route: POST /auth/login
     * 
     * @HttpCode(HttpStatus.OK)
     * - By default, @Post returns 201 Created
     * - Login should return 200 OK instead
     * - This decorator overrides the default status code
     * 
     * WHY 200 instead of 201?
     * - 201 Created: Use when creating a new resource
     * - 200 OK: Use for successful operations that don't create resources
     * - Login doesn't create anything, so 200 is correct
     */
    @Post('login')
    @HttpCode(HttpStatus.OK)
    @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    async login(@Body() loginDto: LoginDto) {
        return this.authService.login(loginDto);
    }
}

/**
 * 🎓 EXAMPLE API REQUESTS
 * 
 * ==================== REGISTRATION ====================
 * 
 * Request:
 * POST /auth/register
 * Content-Type: application/json
 * 
 * {
 *   "email": "john@example.com",
 *   "username": "john_doe",
 *   "password": "SecurePass123!"
 * }
 * 
 * Success Response (201 Created):
 * {
 *   "message": "Account created successfully",
 *   "user": {
 *     "id": 1,
 *     "email": "john@example.com",
 *     "username": "john_doe",
 *     "createdAt": "2026-02-03T20:45:00.000Z",
 *     "updatedAt": "2026-02-03T20:45:00.000Z"
 *   }
 * }
 * 
 * Error Response - Validation (400 Bad Request):
 * {
 *   "statusCode": 400,
 *   "message": [
 *     "Please provide a valid email address",
 *     "Password must contain at least one uppercase letter..."
 *   ],
 *   "error": "Bad Request"
 * }
 * 
 * Error Response - Duplicate Email (409 Conflict):
 * {
 *   "statusCode": 409,
 *   "message": "Email already exists",
 *   "error": "Conflict"
 * }
 * 
 * ==================== LOGIN ====================
 * 
 * Request:
 * POST /auth/login
 * Content-Type: application/json
 * 
 * {
 *   "email": "john@example.com",
 *   "password": "SecurePass123!"
 * }
 * 
 * Success Response (200 OK):
 * {
 *   "message": "Login successful",
 *   "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
 *   "user": {
 *     "id": 1,
 *     "email": "john@example.com",
 *     "username": "john_doe"
 *   }
 * }
 * 
 * Error Response - Invalid Credentials (401 Unauthorized):
 * {
 *   "statusCode": 401,
 *   "message": "Invalid credentials",
 *   "error": "Unauthorized"
 * }
 * 
 * ==================== TESTING WITH CURL ====================
 * 
 * # Register
 * curl -X POST http://localhost:3001/auth/register \
 *   -H "Content-Type: application/json" \
 *   -d '{"email":"john@example.com","username":"john_doe","password":"SecurePass123!"}'
 * 
 * # Login
 * curl -X POST http://localhost:3001/auth/login \
 *   -H "Content-Type: application/json" \
 *   -d '{"email":"john@example.com","password":"SecurePass123!"}'
 */
