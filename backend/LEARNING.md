# 🎓 Security Concepts: Bcrypt, JWT, and SHA

## 📚 Table of Contents
1. [Password Security Overview](#password-security-overview)
2. [SHA (Secure Hash Algorithm)](#sha-secure-hash-algorithm)
3. [Bcrypt](#bcrypt)
4. [JWT (JSON Web Tokens)](#jwt-json-web-tokens)
5. [Comparison Table](#comparison-table)
6. [Practical Implementation](#practical-implementation)

---

## Password Security Overview

When building authentication systems, we need to solve TWO different problems:
1. **Storage**: How do we safely store passwords in the database?
2. **Authentication**: How do we verify a user's identity after login?

**Bcrypt** solves problem #1 (password storage).  
**JWT** solves problem #2 (maintaining authentication state).  
**SHA** is a building block but **NOT secure enough alone** for passwords.

---

## SHA (Secure Hash Algorithm)

### What is SHA?

SHA (e.g., SHA-256, SHA-512) is a **cryptographic hash function** that converts any input into a fixed-length string.

```javascript
// Example: SHA-256 hashing
const crypto = require('crypto');
const password = "myPassword123";
const hash = crypto.createHash('sha256').update(password).digest('hex');

console.log(hash); 
// Output: "ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f"
```

### Characteristics

✅ **Deterministic**: Same input always produces same output  
✅ **Fast**: Computes hash very quickly  
✅ **One-way**: Cannot reverse the hash to get original password  
✅ **Avalanche effect**: Tiny input change = completely different hash

### Why SHA Alone is NOT Secure for Passwords

❌ **Too Fast**: Attackers can test billions of password combinations per second  
❌ **No Salt**: Same password = same hash (vulnerable to rainbow table attacks)  
❌ **Predictable**: No randomness added

**Rainbow Table Attack Example:**
```
Attacker pre-computes hashes for common passwords:
"password123" → SHA256 → "ef92b778..."
"qwerty"      → SHA256 → "65e84be3..."

If they find "ef92b778..." in your database, they know the password is "password123"!
```

**Use Case**: SHA is great for **file integrity checks**, **digital signatures**, but NOT for passwords.

---

## Bcrypt

### What is Bcrypt?

Bcrypt is a **password-hashing function** specifically designed to be **slow** and includes **automatic salting**.

### How Bcrypt Works

```javascript
const bcrypt = require('bcrypt');

// 1. Hash a password (during registration)
const password = "myPassword123";
const saltRounds = 10; // Work factor (higher = slower & more secure)

const hashedPassword = await bcrypt.hash(password, saltRounds);
console.log(hashedPassword);
// Output: "$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy"
```

#### Breaking Down the Bcrypt Hash

```
$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
 │   │  │                                                        │
 │   │  └── Salt (22 characters)                                │
 │   └────── Cost factor (10 = 2^10 rounds)                     │
 └────────── Algorithm version                                  │
                                                   Hashed password (31 chars)
```

### Key Features

✅ **Built-in Salt**: Automatically generates random salt for each password  
✅ **Adaptive**: Can increase cost factor as computers get faster  
✅ **Slow by Design**: Takes ~100ms to hash (prevents brute-force attacks)  
✅ **Same Password, Different Hash**: Each hash is unique due to random salt

```javascript
// Same password hashed twice = different results!
await bcrypt.hash("password123", 10); 
// → "$2b$10$AbCdEfGhI..."

await bcrypt.hash("password123", 10); 
// → "$2b$10$XyZwVuT..."  (DIFFERENT!)
```

### Verifying Passwords

```javascript
// 2. Compare password during login
const loginPassword = "myPassword123";
const storedHash = "$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy";

const isMatch = await bcrypt.compare(loginPassword, storedHash);
console.log(isMatch); // true or false
```

**How `compare()` works:**
1. Extracts the salt from the stored hash
2. Hashes the login password using that same salt
3. Compares the result with the stored hash

### Salt Rounds Explained

```javascript
// Cost Factor = Number of hashing rounds = 2^saltRounds

saltRounds = 10 → 2^10 = 1,024 rounds   (~100ms)
saltRounds = 12 → 2^12 = 4,096 rounds   (~400ms)
saltRounds = 14 → 2^14 = 16,384 rounds  (~1.5s)
```

**Recommendation**: Use **10-12** for web applications (good balance of security & speed).

---

## JWT (JSON Web Tokens)

### What is JWT?

JWT is a **token-based authentication standard** used to securely transmit information between parties. It's NOT for hashing passwords—it's for **maintaining login sessions**.

### JWT Structure

A JWT consists of three parts separated by dots:

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEyMywiZW1haWwiOiJ1c2VyQGV4YW1wbGUuY29tIn0.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
 └──────────── HEADER ─────────────┘ └──────────── PAYLOAD ──────────────────────────────┘ └──────────── SIGNATURE ────────────────┘
```

#### 1. Header (Algorithm & Token Type)
```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```

#### 2. Payload (User Data)
```json
{
  "userId": 123,
  "email": "user@example.com",
  "iat": 1516239022,
  "exp": 1516242622
}
```

#### 3. Signature (Verification)
```javascript
HMACSHA256(
  base64UrlEncode(header) + "." + base64UrlEncode(payload),
  SECRET_KEY
)
```

### How JWT Works in Authentication

```javascript
// 1. User logs in with email/password
// 2. Server verifies password with bcrypt
// 3. Server creates JWT with user info

const jwt = require('jsonwebtoken');

const payload = {
  userId: 123,
  email: 'user@example.com'
};

const token = jwt.sign(payload, 'YOUR_SECRET_KEY', { expiresIn: '1h' });
// Returns: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

// 4. Send token to client
res.json({ token });
```

```javascript
// 5. Client sends token with each request
// Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

// 6. Server verifies token
try {
  const decoded = jwt.verify(token, 'YOUR_SECRET_KEY');
  console.log(decoded); // { userId: 123, email: '...', iat: ..., exp: ... }
} catch (error) {
  // Token invalid or expired
}
```

### Key Features

✅ **Stateless**: Server doesn't need to store session data  
✅ **Self-contained**: Token contains user info (no database lookup needed)  
✅ **Tamper-proof**: Signature ensures token hasn't been modified  
❌ **Not encrypted**: Payload is readable (base64, not encrypted)

**Important**: NEVER store sensitive data (like passwords) in JWT payload!

---

## Comparison Table

| Feature | SHA-256 | Bcrypt | JWT |
|---------|---------|--------|-----|
| **Purpose** | General hashing | Password storage | Token authentication |
| **Speed** | Very fast | Intentionally slow | Fast (signing/verifying) |
| **Salting** | Manual | Automatic | Not applicable |
| **Reversible** | No | No | Yes (decode payload) |
| **Use for passwords?** | ❌ No (alone) | ✅ Yes | ❌ No |
| **Use for sessions?** | ❌ No | ❌ No | ✅ Yes |
| **Rainbow table resistant** | ❌ No (without salt) | ✅ Yes | Not applicable |
| **Example output** | `ef92b778bafe...` (64 chars) | `$2b$10$N9qo8uLO...` (60 chars) | `eyJhbGciOi...` (variable) |

---

## Practical Implementation

### Complete Authentication Flow

```javascript
// ==========================================
// REGISTRATION (using Bcrypt)
// ==========================================
async function registerUser(email, password) {
  // 1. Validate password strength
  if (password.length < 8) throw new Error('Password too short');
  
  // 2. Hash password with bcrypt
  const hashedPassword = await bcrypt.hash(password, 10);
  
  // 3. Store in database
  await database.users.create({
    email: email,
    password: hashedPassword  // NEVER store plain password!
  });
}

// ==========================================
// LOGIN (using Bcrypt + JWT)
// ==========================================
async function loginUser(email, password) {
  // 1. Find user in database
  const user = await database.users.findByEmail(email);
  if (!user) throw new Error('Invalid credentials');
  
  // 2. Compare password with bcrypt
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) throw new Error('Invalid credentials');
  
  // 3. Generate JWT token
  const token = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );
  
  // 4. Return token to client
  return { token };
}

// ==========================================
// PROTECTED ROUTE (using JWT)
// ==========================================
function authMiddleware(req, res, next) {
  // 1. Extract token from header
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  
  try {
    // 2. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 3. Attach user info to request
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}
```

---

## Summary

### When to Use Each

**Bcrypt** → **Storing passwords** in the database  
- Registration: Hash password before saving  
- Login: Compare input password with stored hash

**JWT** → **Maintaining authentication** after login  
- Send token to client after successful login  
- Client includes token in subsequent requests  
- Server verifies token to identify user

**SHA** → **NOT for passwords**  
- Use for file checksums, digital signatures  
- Can be used within bcrypt's internal algorithm  
- Can be used for JWT signatures (HMAC-SHA256)

### The Complete Picture

```
User Registration:
Password → Bcrypt.hash() → Hashed Password → Database

User Login:
1. Password + Email → Server
2. Bcrypt.compare(password, storedHash) → Valid?
3. JWT.sign(userData) → Token
4. Token → Client

Authenticated Requests:
1. Token in Authorization header
2. JWT.verify(token) → User data
3. Access granted
```

---

**Next Steps**: You'll see these concepts in action as we implement the NestJS authentication module! 🚀
