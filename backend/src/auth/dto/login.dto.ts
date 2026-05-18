import { IsEmail, IsString, MinLength } from 'class-validator';

/**
 * 🎓 LoginDto
 * 
 * Similar to RegisterDto, but simpler since we only need email + password
 * for login. No username required here.
 */

export class LoginDto {
    @IsEmail({}, { message: 'Please provide a valid email address' })
    email: string;

    @IsString()
    @MinLength(1, { message: 'Password is required' })
    password: string;
}

/**
 * 🎓 WHY SEPARATE DTOs?
 * 
 * We could reuse RegisterDto for login, but separate DTOs are better because:
 * 
 * 1. Different validation rules (login doesn't need username)
 * 2. Clarity: LoginDto is self-documenting
 * 3. Flexibility: Can add login-specific fields (e.g., "rememberMe")
 * 4. Security: Don't expose registration logic in login endpoint
 */
