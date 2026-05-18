# Earendel Backend - NestJS API

## 📚 Educational Resources

Before diving into the code, read these guides to understand the concepts:

1. **[LEARNING.md](./LEARNING.md)** - Understand bcrypt, JWT, and SHA hashing
2. **[NESTJS-GUIDE.md](./NESTJS-GUIDE.md)** - Learn NestJS core concepts

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- Supabase account (for PostgreSQL database)
- npm or yarn package manager

### Step 1: Install Dependencies

```bash
cd C:\earendel\backend
npm install
```

### Step 2: Configure Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   copy .env.example .env
   ```

2. Get your Supabase database URL:
   - Go to https://app.supabase.com
   - Select your project
   - Go to **Settings** → **Database**
   - Copy the **Connection string** (URI format)

3. Edit `.env` and update:
   ```env
   DATABASE_URL=your-supabase-connection-string
   JWT_SECRET=your-random-secret-key
   PORT=3001
   NODE_ENV=development
   ```

4. Generate a secure JWT secret:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

### Step 3: Start the Backend Server

```bash
npm run start:dev
```

You should see:
```
🚀 Server is running on http://localhost:3001
📚 API Endpoints:
   POST http://localhost:3001/auth/register
   POST http://localhost:3001/auth/login
```

## 🎯 API Endpoints

### 1. Register New Account

**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "email": "user@example.com",
  "username": "john_doe",
  "password": "SecurePass123!"
}
```

**Success Response (201):**
```json
{
  "message": "Account created successfully",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "username": "john_doe",
    "createdAt": "2026-02-03T20:45:00.000Z",
    "updatedAt": "2026-02-03T20:45:00.000Z"
  }
}
```

**Error Response (409 - Email exists):**
```json
{
  "statusCode": 409,
  "message": "Email already exists",
  "error": "Conflict"
}
```

### 2. Login

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

**Success Response (200):**
```json
{
  "message": "Login successful",
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "username": "john_doe"
  }
}
```

## 🧪 Testing with cURL

### Register a New User

```bash
curl -X POST http://localhost:3001/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"test@example.com\",\"username\":\"testuser\",\"password\":\"Test123!@#\"}"
```

### Login

```bash
curl -X POST http://localhost:3001/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"test@example.com\",\"password\":\"Test123!@#\"}"
```

## 📁 Project Structure

```
backend/
├── src/
│   ├── auth/                    # Authentication module
│   │   ├── dto/                 # Data Transfer Objects
│   │   │   ├── register.dto.ts  # Registration validation
│   │   │   └── login.dto.ts     # Login validation
│   │   ├── entities/            
│   │   │   └── user.entity.ts   # User database model
│   │   ├── auth.controller.ts   # HTTP request handlers
│   │   ├── auth.service.ts      # Business logic
│   │   └── auth.module.ts       # Module configuration
│   │
│   ├── app.module.ts            # Root module
│   └── main.ts                  # Application entry point
│
├── LEARNING.md                  # Security concepts guide
├── NESTJS-GUIDE.md             # NestJS tutorial
├── .env                         # Environment variables (DO NOT COMMIT!)
└── package.json
```

## 🔒 Security Features

✅ **Password Hashing** - Uses bcrypt with 10 salt rounds  
✅ **JWT Authentication** - Stateless token-based auth  
✅ **Input Validation** - Automatic validation with class-validator  
✅ **CORS Enabled** - Frontend can connect from different port  
✅ **No Password Leaks** - Passwords never returned in responses

## 🎓 Learning Path

If you're new to NestJS, follow this order:

1. Read **LEARNING.md** to understand security concepts
2. Read **NESTJS-GUIDE.md** to learn NestJS patterns
3. Study the code in this order:
   - `src/auth/entities/user.entity.ts` - Database model
   - `src/auth/dto/register.dto.ts` - Validation rules
   - `src/auth/auth.service.ts` - Business logic
   - `src/auth/auth.controller.ts` - HTTP layer
   - `src/auth/auth.module.ts` - Module wiring
   - `src/app.module.ts` - Database configuration
   - `src/main.ts` - Server setup

Each file has extensive educational comments explaining every concept!

## 🐛 Troubleshooting

**Error:** "Cannot connect to database"
- Check your DATABASE_URL in `.env`
- Ensure Supabase project is running
- Verify network connectivity

**Error:** "JWT secret not configured"
- Make sure JWT_SECRET is set in `.env`
- Generate a new secret if needed

**Error:** "Port 3001 already in use"
- Change PORT in `.env` to a different number
- Or kill the process using port 3001

## 📝 Next Steps

- [ ] Connect frontend to backend API
- [ ] Add email verification
- [ ] Implement password reset
- [ ] Add user profile management
- [ ] Create protected routes with JWT guards

## 🤝 Contributing

This is an educational project. Feel free to experiment and learn!
