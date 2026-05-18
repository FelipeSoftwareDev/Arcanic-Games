import { IsEmail, IsString, MinLength, MaxLength, Matches } from 'class-validator';

/**
 * 🎓 NESTJS CONCEPT: DTO (Data Transfer Object)
 * 
 * A DTO defines the SHAPE and VALIDATION RULES for data coming into your API.
 * 
 * WHY USE DTOs?
 * 1. Type Safety: TypeScript knows what data to expect
 * 2. Validation: Automatically reject invalid data
 * 3. Documentation: Self-documenting API
 * 4. Security: Only accept expected fields (no extra properties)
 * 
 * This RegisterDto will validate the registration request body.
 */

export class RegisterDto {
    /**
     * 🎓 @IsEmail()
     * 
     * Validates that the string is a valid email format.
     * 
     * Valid: "user@example.com"
     * Invalid: "notanemail", "user@", "@example.com"
     * 
     * NestJS will automatically return a 400 Bad Request if invalid.
     */
    @IsEmail({}, { message: 'Please provide a valid email address' })
    email: string;

    /**
     * 🎓 @IsString() & @MinLength() & @MaxLength()
     * 
     * Combine multiple validators:
     * - Must be a string
     * - At least 3 characters
     * - At most 20 characters
     */
    @IsString()
    @MinLength(3, { message: 'Username must be at least 3 characters long' })
    @MaxLength(20, { message: 'Username must not exceed 20 characters' })
    username: string;

    /**
     * 🎓 @Matches() - Regular Expression Validation
     * 
     * Enforces password complexity:
     * - At least 8 characters
     * - At least one uppercase letter
     * - At least one lowercase letter
     * - At least one number
     * - At least one special character (@$!%*?&)
     * 
     * Valid: "MyPass123!"
     * Invalid: "password" (no uppercase, no special char)
     */
    @IsString()
    @MinLength(8, { message: 'Password must be at least 8 characters long' })
    @Matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        {
            message: 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
        },
    )
    password: string;
}

/**
 * 🎓 HOW THIS DTO IS USED IN A CONTROLLER:
 * 
 * @Post('register')
 * @UsePipes(new ValidationPipe())  // 👈 Enables validation
 * async register(@Body() registerDto: RegisterDto) {
 *   // If validation fails, this code NEVER runs
 *   // NestJS automatically returns 400 with error details
 *   
 *   return this.authService.register(registerDto);
 * }
 * 
 * 🎓 EXAMPLE REQUEST & RESPONSE:
 * 
 * ✅ Valid Request:
 * POST /auth/register
 * {
 *   "email": "user@example.com",
 *   "username": "john_doe",
 *   "password": "SecurePass123!"
 * }
 * 
 * ❌ Invalid Request:
 * POST /auth/register
 * {
 *   "email": "invalid-email",
 *   "username": "ab",  // Too short
 *   "password": "weak"  // Doesn't meet requirements
 * }
 * 
 * Response (400 Bad Request):
 * {
 *   "statusCode": 400,
 *   "message": [
 *     "Please provide a valid email address",
 *     "Username must be at least 3 characters long",
 *     "Password must contain at least one uppercase letter..."
 *   ],
 *   "error": "Bad Request"
 * }
 */
