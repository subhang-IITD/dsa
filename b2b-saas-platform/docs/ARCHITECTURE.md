# Architecture Overview

## System Architecture

The B2B SaaS platform follows a modern three-tier architecture:

```
┌─────────────┐
│   Frontend  │  React SPA with Tailwind CSS
│  (Port 3000)│
└──────┬──────┘
       │ HTTP/REST
       │
┌──────▼──────┐
│   Backend   │  Node.js + Express API
│  (Port 5000)│
└──────┬──────┘
       │
       ├─────────┐
       │         │
┌──────▼────┐ ┌─▼──────┐
│ PostgreSQL│ │ Redis  │
│(Port 5432)│ │(Port   │
└───────────┘ │ 6379)  │
              └────────┘
```

## Technology Stack

### Frontend
- **React 18**: Modern UI library with hooks
- **React Router v6**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client for API calls
- **Context API**: State management

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **Prisma**: Type-safe ORM
- **JWT**: Token-based authentication
- **Bcrypt**: Password hashing
- **Helmet**: Security middleware
- **Morgan**: HTTP logging

### Database
- **PostgreSQL**: Primary database
- **Redis**: Caching and session storage (optional)

### DevOps
- **Docker**: Containerization
- **Docker Compose**: Multi-container orchestration

## Core Concepts

### Multi-Tenancy

The platform implements organization-based multi-tenancy:

1. **Organizations**: Top-level tenant entities
2. **Memberships**: Link users to organizations with roles
3. **Data Isolation**: All data is scoped to organizations

### Authentication Flow

```
1. User registers/logs in
2. Server validates credentials
3. Server generates JWT token
4. Client stores token (localStorage)
5. Client includes token in API requests
6. Server validates token for protected routes
```

### Authorization (RBAC)

Four levels of access control:
- **OWNER**: Full access, can delete organization
- **ADMIN**: Manage organization and members
- **MEMBER**: Regular access to organization resources
- **VIEWER**: Read-only access

### Subscription Management

Organizations have subscriptions with:
- **Plans**: FREE, STARTER, PROFESSIONAL, ENTERPRISE
- **Status**: TRIAL, ACTIVE, PAST_DUE, CANCELLED, EXPIRED
- **Trial Period**: 14 days by default

## Data Model

### Core Entities

#### User
```
- id (UUID)
- email (unique)
- password (hashed)
- firstName, lastName
- avatar
- isActive
- emailVerified
```

#### Organization
```
- id (UUID)
- name
- slug (unique, URL-friendly)
- description
- website
- logo
- ownerId (references User)
```

#### Membership
```
- id (UUID)
- userId (references User)
- organizationId (references Organization)
- role (OWNER|ADMIN|MEMBER|VIEWER)
- isActive
- invitedAt, joinedAt
```

#### Subscription
```
- id (UUID)
- organizationId (references Organization)
- plan (FREE|STARTER|PROFESSIONAL|ENTERPRISE)
- status (TRIAL|ACTIVE|PAST_DUE|CANCELLED|EXPIRED)
- startDate, endDate
- trialEndsAt
- stripeCustomerId, stripeSubscriptionId
```

### Relationships

```
User ──┬─< Membership >─┬── Organization
       │                 │
       └─< (owns) >──────┘

Organization ─< Subscription
```

## Security Measures

### Authentication
- Passwords hashed with bcrypt (10 rounds)
- JWT tokens for stateless authentication
- Token expiration (7 days default)

### Authorization
- Role-based access control (RBAC)
- Middleware checks for organization membership
- Resource-level permissions

### API Security
- Helmet.js for security headers
- CORS configured for specific origins
- Rate limiting (100 req/15min)
- Input validation with express-validator
- SQL injection protection via Prisma ORM
- XSS protection

### Data Protection
- HTTPS enforcement in production
- Environment variables for secrets
- No sensitive data in logs
- Audit logging for important actions

## Scalability Considerations

### Horizontal Scaling
- Stateless API design
- JWT tokens (no server-side sessions)
- Load balancer ready

### Database Optimization
- Indexed fields (email, slug, userId+organizationId)
- Connection pooling via Prisma
- Read replicas support

### Caching Strategy
- Redis for session/cache data
- API response caching
- Static asset CDN

### Performance
- Lazy loading in frontend
- Pagination for list endpoints
- Database query optimization
- Asset minification and bundling

## Monitoring & Logging

### Application Logs
- Morgan for HTTP request logging
- Winston for application logging
- Error tracking and reporting

### Metrics
- API response times
- Error rates
- Active users
- Resource utilization

### Audit Trail
- User actions logged to AuditLog table
- Organization changes tracked
- Membership modifications recorded

## Deployment Architecture

### Development
```
Docker Compose:
- postgres (local)
- redis (local)
- backend (hot reload)
- frontend (hot reload)
```

### Production
```
Load Balancer
├── Frontend (Static hosting/CDN)
├── Backend API (Multiple instances)
├── PostgreSQL (Managed database)
└── Redis (Managed cache)
```

## API Design Principles

1. **RESTful**: Standard HTTP methods and status codes
2. **Versioned**: API version in URL (future: /api/v1)
3. **Consistent**: Uniform response format
4. **Paginated**: Large datasets paginated
5. **Documented**: OpenAPI/Swagger docs

## Error Handling

### Client Errors (4xx)
- 400: Bad Request (validation)
- 401: Unauthorized (auth required)
- 403: Forbidden (insufficient permissions)
- 404: Not Found
- 429: Too Many Requests

### Server Errors (5xx)
- 500: Internal Server Error
- Detailed errors in development
- Generic messages in production

## Future Enhancements

1. **Microservices**: Split monolith into services
2. **WebSockets**: Real-time features
3. **Search**: Elasticsearch integration
4. **File Storage**: S3/CloudStorage integration
5. **Email Service**: Transactional emails
6. **Analytics**: Usage tracking and reporting
7. **Mobile Apps**: Native iOS/Android
8. **SSO**: SAML/OAuth providers
9. **Webhooks**: Event notifications
10. **API Gateway**: Centralized routing
