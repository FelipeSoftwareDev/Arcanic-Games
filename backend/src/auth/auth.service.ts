import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
        private jwtService: JwtService,
    ) { }

    async register(registerDto: RegisterDto) {
        const { email, username, password } = registerDto;

        const existingEmail = await this.usersRepository.findOne({
            where: { email },
        });

        if (existingEmail) {
            throw new ConflictException('Email already exists');
        }

        const existingUsername = await this.usersRepository.findOne({
            where: { username },
        });

        if (existingUsername) {
            throw new ConflictException('Username already exists');
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = this.usersRepository.create({
            email,
            username,
            password: hashedPassword,
        });

        const savedUser = await this.usersRepository.save(user);

        const { password: _, ...userWithoutPassword } = savedUser;

        return {
            message: 'Account created successfully',
            user: userWithout Password,
        };
    }

    async login(loginDto: LoginDto) {
        const { email, password } = loginDto;

        const user = await this.usersRepository.findOne({
            where: { email },
        });

        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const payload = { userId: user.id, email: user.email, username: user.username };
        const accessToken = this.jwtService.sign(payload);

        return {
            message: 'Login successful',
            accessToken,
            user: {
                id: user.id,
                email: user.email,
                username: user.username,
            },
        };
    }

    async findById(id: number): Promise<User | null> {
        return this.usersRepository.findOne({ where: { id } });
    }
}
