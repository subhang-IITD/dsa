# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Endpoints

### Authentication

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "token": "jwt_token_here"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe"
  },
  "organizations": [
    {
      "id": "uuid",
      "name": "Acme Corp",
      "slug": "acme-corp",
      "role": "OWNER"
    }
  ]
}
```

#### Get Current User
```http
GET /auth/me
Authorization: Bearer <token>
```

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "emailVerified": true
  },
  "organizations": [...]
}
```

### Organizations

#### List Organizations
```http
GET /organizations
Authorization: Bearer <token>
```

**Response:**
```json
{
  "organizations": [
    {
      "id": "uuid",
      "name": "Acme Corp",
      "slug": "acme-corp",
      "description": "My organization",
      "role": "OWNER",
      "memberCount": 5,
      "subscription": {
        "plan": "PROFESSIONAL",
        "status": "ACTIVE"
      }
    }
  ]
}
```

#### Create Organization
```http
POST /organizations
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Acme Corp",
  "slug": "acme-corp",
  "description": "My organization",
  "website": "https://acme.com"
}
```

#### Get Organization
```http
GET /organizations/:id
Authorization: Bearer <token>
```

#### Update Organization
```http
PUT /organizations/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "New Name",
  "description": "New description"
}
```

**Required Role:** OWNER or ADMIN

#### Delete Organization
```http
DELETE /organizations/:id
Authorization: Bearer <token>
```

**Required Role:** OWNER

#### Get Organization Members
```http
GET /organizations/:id/members
Authorization: Bearer <token>
```

**Response:**
```json
{
  "members": [
    {
      "id": "uuid",
      "role": "OWNER",
      "joinedAt": "2024-01-01T00:00:00.000Z",
      "user": {
        "id": "uuid",
        "email": "user@example.com",
        "firstName": "John",
        "lastName": "Doe"
      }
    }
  ]
}
```

#### Invite User
```http
POST /organizations/:id/invite
Authorization: Bearer <token>
Content-Type: application/json

{
  "email": "newuser@example.com",
  "role": "MEMBER"
}
```

**Required Role:** OWNER or ADMIN

**Available Roles:**
- OWNER (full access, cannot be assigned via invite)
- ADMIN (manage organization and members)
- MEMBER (regular access)
- VIEWER (read-only access)

### Users

#### List Users in Organization
```http
GET /users/:organizationId
Authorization: Bearer <token>
```

#### Update User Role
```http
PUT /users/:organizationId/:userId
Authorization: Bearer <token>
Content-Type: application/json

{
  "role": "ADMIN"
}
```

**Required Role:** OWNER or ADMIN

#### Remove User
```http
DELETE /users/:organizationId/:userId
Authorization: Bearer <token>
```

**Required Role:** OWNER or ADMIN

### Subscriptions

#### Get Subscription
```http
GET /subscriptions/:organizationId
Authorization: Bearer <token>
```

**Response:**
```json
{
  "subscription": {
    "id": "uuid",
    "plan": "PROFESSIONAL",
    "status": "ACTIVE",
    "startDate": "2024-01-01T00:00:00.000Z",
    "endDate": null,
    "trialEndsAt": null
  }
}
```

#### Create Subscription
```http
POST /subscriptions/:organizationId
Authorization: Bearer <token>
Content-Type: application/json

{
  "plan": "PROFESSIONAL"
}
```

**Required Role:** OWNER or ADMIN

**Available Plans:**
- FREE
- STARTER
- PROFESSIONAL
- ENTERPRISE

#### Update Subscription
```http
PUT /subscriptions/:organizationId/:subscriptionId
Authorization: Bearer <token>
Content-Type: application/json

{
  "plan": "ENTERPRISE",
  "status": "ACTIVE"
}
```

**Required Role:** OWNER or ADMIN

#### Cancel Subscription
```http
POST /subscriptions/:organizationId/:subscriptionId/cancel
Authorization: Bearer <token>
```

**Required Role:** OWNER or ADMIN

## Error Responses

All endpoints may return error responses in the following format:

```json
{
  "error": "Error message"
}
```

Common HTTP status codes:
- 400: Bad Request (validation errors)
- 401: Unauthorized (missing or invalid token)
- 403: Forbidden (insufficient permissions)
- 404: Not Found
- 429: Too Many Requests (rate limit exceeded)
- 500: Internal Server Error

## Rate Limiting

API requests are rate-limited to prevent abuse:
- Default: 100 requests per 15 minutes per IP
- Authentication endpoints: 5 requests per 15 minutes per IP

Rate limit information is included in response headers:
- `X-RateLimit-Limit`: Maximum number of requests
- `X-RateLimit-Remaining`: Number of requests remaining
- `X-RateLimit-Reset`: Time when the rate limit resets
