# Chat Service API 💬

Professional NestJS + TypeScript backend service for handling conversation messages between users and agents.

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- pnpm

### Installation

```bash
pnpm install
```

### Run the Server

**Development mode (with auto-reload):**

```bash
pnpm run start:dev
```

**Production mode:**

```bash
pnpm run build
pnpm run start:prod
```

The server will start on `http://localhost:3000`

---

## 📡 API Endpoint

### POST /chat/send

Send a new message to a conversation.

#### Request Body

```json
{
  "conversationId": "123",
  "sender": "user",
  "message": "Hi, do you have red dresses?"
}
```

#### Field Validation

- `conversationId` - **Required**, non-empty string
- `sender` - **Required**, must be either `"user"` or `"agent"`
- `message` - **Required**, non-empty string

#### Success Response (201 Created)

```json
{
  "ok": true,
  "message": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "conversationId": "123",
    "sender": "user",
    "message": "Hi, do you have red dresses?",
    "createdAt": "2025-12-14T10:30:00.000Z"
  }
}
```

#### Error Response (400 Bad Request)

```json
{
  "ok": false,
  "error": "sender must be either 'user' or 'agent'"
}
```

---

## 🧪 Testing with cURL

### ✅ Send a Valid User Message

```bash
curl -X POST http://localhost:3000/chat/send \
  -H "Content-Type: application/json" \
  -d '{
    "conversationId": "123",
    "sender": "user",
    "message": "Hi, do you have red dresses?"
  }'
```

**Expected Response:**

```json
{
  "ok": true,
  "message": {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "conversationId": "123",
    "sender": "user",
    "message": "Hi, do you have red dresses?",
    "createdAt": "2025-12-14T15:30:45.123Z"
  }
}
```

---

### ✅ Send an Agent Response

```bash
curl -X POST http://localhost:3000/chat/send \
  -H "Content-Type: application/json" \
  -d '{
    "conversationId": "123",
    "sender": "agent",
    "message": "Yes, we have several red dresses in stock!"
  }'
```

---

### ❌ Test Invalid Sender (Should Fail)

```bash
curl -X POST http://localhost:3000/chat/send \
  -H "Content-Type: application/json" \
  -d '{
    "conversationId": "123",
    "sender": "invalid",
    "message": "This should fail"
  }'
```

**Expected Response:**

```json
{
  "ok": false,
  "error": "sender must be either 'user' or 'agent'"
}
```

---

### ❌ Test Missing conversationId (Should Fail)

```bash
curl -X POST http://localhost:3000/chat/send \
  -H "Content-Type: application/json" \
  -d '{
    "sender": "user",
    "message": "Missing conversation ID"
  }'
```

**Expected Response:**

```json
{
  "ok": false,
  "error": "conversationId is required"
}
```

---

### ❌ Test Empty Message (Should Fail)

```bash
curl -X POST http://localhost:3000/chat/send \
  -H "Content-Type: application/json" \
  -d '{
    "conversationId": "123",
    "sender": "user",
    "message": ""
  }'
```

**Expected Response:**

```json
{
  "ok": false,
  "error": "message is required"
}
```

---

### ❌ Test Missing Sender (Should Fail)

```bash
curl -X POST http://localhost:3000/chat/send \
  -H "Content-Type: application/json" \
  -d '{
    "conversationId": "123",
    "message": "No sender provided"
  }'
```

**Expected Response:**

```json
{
  "ok": false,
  "error": "sender is required"
}
```

---

## 📁 Project Structure

```
chat-service/
├── src/
│   ├── chat/
│   │   ├── dto/
│   │   │   ├── send-message.dto.ts       # Request validation DTO
│   │   │   └── message-response.dto.ts   # Response DTO
│   │   ├── entities/
│   │   │   └── message.entity.ts         # Message entity
│   │   ├── chat.controller.ts            # HTTP controller
│   │   ├── chat.service.ts               # Business logic
│   │   └── chat.module.ts                # Chat module
│   ├── common/
│   │   └── filters/
│   │       └── http-exception.filter.ts  # Global error filter
│   ├── app.module.ts                     # Root module
│   └── main.ts                           # Application entry point
├── nest-cli.json                         # NestJS CLI config
├── tsconfig.json                         # TypeScript config
├── package.json
└── README.md
```

---

## 🛠️ Technology Stack

- **NestJS** - Progressive Node.js framework
- **TypeScript** - Type-safe JavaScript
- **class-validator** - Decorator-based validation
- **class-transformer** - Object transformation
- **UUID** - Unique identifier generation
- **pnpm** - Fast, disk space efficient package manager
- **In-memory storage** - No database required

---

## 📝 Available Scripts

```bash
# Development
pnpm run start:dev       # Run with hot-reload

# Production
pnpm run build           # Build for production
pnpm run start:prod      # Run production build

# Code Quality
pnpm run format          # Format code with Prettier
pnpm run lint            # Lint code with ESLint
```

---

## 🔒 Validation Rules

| Field            | Required | Type   | Rules                     |
| ---------------- | -------- | ------ | ------------------------- |
| `conversationId` | ✅ Yes   | string | Non-empty string          |
| `sender`         | ✅ Yes   | string | Must be "user" or "agent" |
| `message`        | ✅ Yes   | string | Non-empty string          |

All validation errors return **400 Bad Request** with a clear error message.

---

## 📊 Response Format

### Success Response Structure

```typescript
{
  ok: true,
  message: {
    id: string,           // UUID v4
    conversationId: string,
    sender: 'user' | 'agent',
    message: string,
    createdAt: string     // ISO 8601 format
  }
}
```

### Error Response Structure

```typescript
{
  ok: false,
  error: string          // Clear error description
}
```

---

## 🎨 Code Quality Features

✅ **TypeScript** - Full type safety  
✅ **DTOs** - Data Transfer Objects for validation  
✅ **Entities** - Domain models  
✅ **Dependency Injection** - Loose coupling  
✅ **Modular Architecture** - Scalable structure  
✅ **Decorators** - Clean, readable code  
✅ **Global Exception Filter** - Consistent error handling  
✅ **Validation Pipe** - Automatic request validation

---

## 📄 License

MIT

---

## 👨‍💻 Developer Notes

This project demonstrates:

- Clean architecture principles
- SOLID principles
- Separation of concerns
- Type-safe development
- Professional NestJS patterns
- Enterprise-grade structure

Built with attention to code quality, maintainability, and scalability.
