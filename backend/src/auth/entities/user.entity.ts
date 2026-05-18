import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

/**
 * 🎓 NESTJS CONCEPT: Entity
 * 
 * An Entity is a class that maps to a database table. TypeORM uses decorators
 * to define how this class relates to the database.
 * 
 * Each instance of this class represents ONE ROW in the "users" table.
 */

@Entity('users')  // 👈 Creates a table named "users" in PostgreSQL
export class User {
    /**
     * 🎓 @PrimaryGeneratedColumn()
     * 
     * Creates an auto-incrementing integer primary key.
     * PostgreSQL will automatically assign unique IDs: 1, 2, 3, etc.
     */
    @PrimaryGeneratedColumn()
    id: number;

    /**
     * 🎓 @Column({ unique: true })
     * 
     * Creates a column in the database with a UNIQUE constraint.
     * This means no two users can have the same email.
     * 
     * If you try to insert a duplicate email, PostgreSQL will throw an error.
     */
    @Column({ unique: true })
    email: string;

    @Column({ unique: true })
    username: string;

    /**
     * 🎓 Password Storage
     * 
     * NEVER store plain text passwords!
     * This column will store HASHED passwords using bcrypt.
     * 
     * Example stored value:
     * "$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy"
     */
    @Column()
    password: string;

    /**
     * 🎓 @CreateDateColumn()
     * 
     * Automatically sets the timestamp when the row is created.
     * You don't need to manually set this value!
     */
    @CreateDateColumn()
    createdAt: Date;

    /**
     * 🎓 @UpdateDateColumn()
     * 
     * Automatically updates the timestamp whenever the row is updated.
     * TypeORM handles this automatically.
     */
    @UpdateDateColumn()
    updatedAt: Date;
}

/**
 * 🎓 HOW THIS ENTITY BECOMES A DATABASE TABLE:
 * 
 * When you run NestJS with TypeORM, this entity generates the following SQL:
 * 
 * CREATE TABLE users (
 *   id SERIAL PRIMARY KEY,
 *   email VARCHAR UNIQUE NOT NULL,
 *   username VARCHAR UNIQUE NOT NULL,
 *   password VARCHAR NOT NULL,
 *   createdAt TIMESTAMP DEFAULT NOW(),
 *   updatedAt TIMESTAMP DEFAULT NOW()
 * );
 * 
 * 🎓 HOW TO USE THIS ENTITY IN SERVICES:
 * 
 * import { InjectRepository } from '@nestjs/typeorm';
 * import { Repository } from 'typeorm';
 * 
 * export class AuthService {
 *   constructor(
 *     @InjectRepository(User)
 *     private usersRepository: Repository<User>
 *   ) {}
 * 
 *   async createUser(data) {
 *     const user = this.usersRepository.create(data);
 *     return this.usersRepository.save(user);
 *   }
 * }
 */
