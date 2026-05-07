# Customer Management REST API

A Node.js REST API built with Express and MongoDB for managing customers.

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- express-validator

## Setup

### Prerequisites
- Node.js >= 16
- MongoDB running locally or a MongoDB Atlas URI

### Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env
# Then edit .env with your MONGO_URI and JWT_SECRET
```

### Run

```bash
# Development (auto-reload)
npm run dev

# Production
npm start
```

Server runs on `http://localhost:5000`

---

## Test Credentials

Register a user via `POST /api/auth/register`, then use the returned token as a Bearer token.

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

---

## API Endpoints

### Auth

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login and get token | No |
| POST | `/api/auth/logout` | Logout | Yes |
| GET | `/api/auth/me` | Get current user | Yes |

### Customers

All customer routes require `Authorization: Bearer <token>` header.

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/customers` | Create a customer |
| GET | `/api/customers` | List all customers |
| GET | `/api/customers/:id` | Get customer by ID |
| PUT | `/api/customers/:id` | Update customer |
| DELETE | `/api/customers/:id` | Delete customer |

### Query Parameters (GET /api/customers)

| Param | Description | Example |
|-------|-------------|---------|
| `search` | Search by name, email, country, phone | `?search=john` |
| `status` | Filter by status | `?status=new` |
| `page` | Page number (default: 1) | `?page=2` |
| `limit` | Results per page (default: 10) | `?limit=20` |

---

## Customer Fields

| Field | Type | Required | Values |
|-------|------|----------|--------|
| fullName | String | Yes | - |
| phoneNumber | String | Yes | - |
| email | String | Yes | - |
| country | String | Yes | - |
| status | String | No | `new`, `contacted`, `offer_sent`, `closed` |
| notes | String | No | - |

---

## Example Requests

### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Customer
```http
POST /api/customers
Authorization: Bearer <token>
Content-Type: application/json

{
  "fullName": "Jane Smith",
  "phoneNumber": "+1234567890",
  "email": "jane@example.com",
  "country": "USA",
  "status": "new",
  "notes": "Met at conference"
}
```

### List Customers with Search & Filter
```http
GET /api/customers?search=jane&status=new&page=1&limit=10
Authorization: Bearer <token>
```

---

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "message": "Error description"
}
```

Validation errors:

```json
{
  "success": false,
  "errors": [
    { "field": "email", "msg": "Valid email is required" }
  ]
}
```
