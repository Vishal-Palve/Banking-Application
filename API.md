# Banking Application API Documentation

## Overview

The Banking Application provides a comprehensive REST API for managing users, accounts, and transactions. This API is built with Spring Boot and follows RESTful principles.

## Base URL

- **Development**: `http://localhost:8080/api`
- **Production**: `https://your-domain.com/api`

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### Getting a Token

#### Login
```http
POST /api/auth/signin
Content-Type: application/json

{
  "username": "your-username",
  "password": "your-password"
}
```

**Response:**
```json
{
  "accessToken": "eyJhbGciOiJIUzUxMiJ9...",
  "tokenType": "Bearer",
  "id": 1,
  "username": "your-username",
  "email": "user@example.com",
  "roles": ["ROLE_USER"]
}
```

## Response Format

All responses follow a consistent format:

### Success Response
```json
{
  "data": { ... },
  "message": "Success message",
  "timestamp": "2023-11-15T10:30:00Z"
}
```

### Error Response
```json
{
  "error": "Error message",
  "message": "Detailed error description",
  "status": 400,
  "timestamp": "2023-11-15T10:30:00Z",
  "path": "/api/endpoint"
}
```

## API Endpoints

### Authentication Endpoints

#### User Registration
```http
POST /api/auth/signup
Content-Type: application/json

{
  "username": "newuser",
  "email": "user@example.com",
  "password": "securepassword",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "1234567890"
}
```

**Response:**
```json
{
  "id": 1,
  "username": "newuser",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "1234567890",
  "isActive": true,
  "role": "USER",
  "createdAt": "2023-11-15T10:30:00Z",
  "updatedAt": "2023-11-15T10:30:00Z"
}
```

### User Management Endpoints

#### Get All Users (Admin Only)
```http
GET /api/users
Authorization: Bearer <admin-token>
```

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "username": "user1",
      "email": "user1@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "isActive": true,
      "role": "USER"
    }
  ],
  "message": "Users retrieved successfully",
  "timestamp": "2023-11-15T10:30:00Z"
}
```

#### Get User by ID
```http
GET /api/users/{id}
Authorization: Bearer <token>
```

#### Update User
```http
PUT /api/users/{id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "Updated",
  "lastName": "Name",
  "email": "updated@example.com",
  "phone": "9876543210"
}
```

### Account Management Endpoints

#### Get User Accounts
```http
GET /api/accounts/user/{userId}
Authorization: Bearer <token>
```

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "accountNumber": "1234567890",
      "userId": 1,
      "accountType": "CHECKING",
      "balance": 5000.00,
      "currency": "USD",
      "status": "ACTIVE",
      "createdAt": "2023-11-15T10:30:00Z",
      "updatedAt": "2023-11-15T10:30:00Z"
    }
  ],
  "message": "Accounts retrieved successfully",
  "timestamp": "2023-11-15T10:30:00Z"
}
```

#### Create Account
```http
POST /api/accounts
Authorization: Bearer <token>
Content-Type: application/json

{
  "userId": 1,
  "accountType": "SAVINGS",
  "currency": "USD"
}
```

#### Get Account by Number
```http
GET /api/accounts/number/{accountNumber}
Authorization: Bearer <token>
```

#### Update Account
```http
PUT /api/accounts/{id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "accountType": "BUSINESS",
  "status": "ACTIVE"
}
```

### Transaction Endpoints

#### Get User Transactions
```http
GET /api/transactions/user/{userId}?page=0&size=10
Authorization: Bearer <token>
```

**Response:**
```json
{
  "data": {
    "content": [
      {
        "id": 1,
        "transactionId": "TXN123456789",
        "fromAccountNumber": "1234567890",
        "toAccountNumber": "0987654321",
        "amount": 100.00,
        "transactionType": "TRANSFER",
        "description": "Payment for services",
        "status": "COMPLETED",
        "createdAt": "2023-11-15T10:30:00Z"
      }
    ],
    "totalElements": 50,
    "totalPages": 5,
    "size": 10,
    "number": 0
  },
  "message": "Transactions retrieved successfully",
  "timestamp": "2023-11-15T10:30:00Z"
}
```

#### Transfer Funds
```http
POST /api/transactions/transfer
Authorization: Bearer <token>
Content-Type: application/json

{
  "fromAccountNumber": "1234567890",
  "toAccountNumber": "0987654321",
  "amount": 100.00,
  "description": "Payment for services"
}
```

**Response:**
```json
{
  "data": {
    "id": 1,
    "transactionId": "TXN123456789",
    "fromAccountNumber": "1234567890",
    "toAccountNumber": "0987654321",
    "amount": 100.00,
    "transactionType": "TRANSFER",
    "description": "Payment for services",
    "status": "COMPLETED",
    "createdAt": "2023-11-15T10:30:00Z"
  },
  "message": "Transfer completed successfully",
  "timestamp": "2023-11-15T10:30:00Z"
}
```

#### Get Account Transactions
```http
GET /api/transactions/account/{accountNumber}
Authorization: Bearer <token>
```

## Error Codes

### HTTP Status Codes

- `200` - Success
- `201` - Created successfully
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `422` - Unprocessable Entity
- `500` - Internal Server Error

### Application Error Codes

```json
{
  "error": "VALIDATION_ERROR",
  "message": "Validation failed",
  "errors": {
    "username": "Username is required",
    "email": "Email format is invalid"
  }
}
```

Common error codes:
- `VALIDATION_ERROR` - Input validation failed
- `AUTHENTICATION_ERROR` - Authentication failed
- `AUTHORIZATION_ERROR` - Access denied
- `RESOURCE_NOT_FOUND` - Resource not found
- `DUPLICATE_RESOURCE` - Resource already exists
- `INSUFFICIENT_FUNDS` - Not enough balance for transaction
- `INVALID_ACCOUNT_STATUS` - Account is not active
- `TRANSACTION_FAILED` - Transaction processing failed

## Rate Limiting

The API implements rate limiting to prevent abuse:

- **Standard endpoints**: 100 requests per minute per IP
- **Authentication endpoints**: 5 requests per minute per IP
- **Transaction endpoints**: 10 requests per minute per user

Rate limit headers are included in responses:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1640995200
```

## Pagination

List endpoints support pagination with the following parameters:

- `page` - Page number (0-based, default: 0)
- `size` - Page size (default: 20, max: 100)
- `sort` - Sort criteria (e.g., `createdAt,desc`)

Example:
```http
GET /api/transactions/user/1?page=0&size=10&sort=createdAt,desc
```

## Filtering and Search

Some endpoints support filtering:

```http
GET /api/transactions/user/1?fromDate=2023-01-01&toDate=2023-12-31&minAmount=100
```

Supported filters:
- `fromDate` - Start date (ISO 8601 format)
- `toDate` - End date (ISO 8601 format)
- `minAmount` - Minimum transaction amount
- `maxAmount` - Maximum transaction amount
- `transactionType` - Type of transaction

## Webhooks (Future Enhancement)

The API will support webhooks for real-time notifications:

### Webhook Events
- `transaction.completed` - Transaction completed
- `account.created` - New account created
- `account.status.changed` - Account status changed
- `user.created` - New user registered

### Webhook Payload
```json
{
  "event": "transaction.completed",
  "timestamp": "2023-11-15T10:30:00Z",
  "data": {
    "transactionId": "TXN123456789",
    "amount": 100.00,
    "status": "COMPLETED"
  }
}
```

## SDK and Libraries

### JavaScript/Node.js SDK
```javascript
import { BankingAPI } from 'banking-api-sdk';

const client = new BankingAPI({
  baseURL: 'https://api.yourbank.com',
  apiKey: 'your-api-key'
});

// Get user accounts
const accounts = await client.accounts.getUserAccounts(userId);

// Transfer funds
const transaction = await client.transactions.transfer({
  fromAccount: '1234567890',
  toAccount: '0987654321',
  amount: 100.00
});
```

### Java SDK
```java
BankingApiClient client = BankingApiClient.builder()
    .baseUrl("https://api.yourbank.com")
    .apiKey("your-api-key")
    .build();

// Get user accounts
List<Account> accounts = client.accounts().getUserAccounts(userId);

// Transfer funds
Transaction transaction = client.transactions().transfer(transferRequest);
```

## Testing

### Test Environment
- **Base URL**: `https://api-staging.yourbank.com`
- **Test Database**: Isolated test data
- **Test Cards**: Use test card numbers

### Test Data
```json
{
  "testUser": {
    "username": "testuser",
    "password": "testpass123",
    "email": "test@example.com"
  },
  "testAccounts": [
    {
      "accountNumber": "1111111111",
      "balance": 10000.00
    },
    {
      "accountNumber": "2222222222",
      "balance": 5000.00
    }
  ]
}
```

## Support

For API support:
- Email: api-support@yourbank.com
- Documentation: https://docs.yourbank.com/api
- Status Page: https://status.yourbank.com
- Postman Collection: https://postman.yourbank.com/collections

## Changelog

### Version 1.0.0
- Initial API release
- User authentication and management
- Account management
- Transaction processing
- Basic error handling
- Rate limiting implementation