# B2B SaaS Platform

A modern B2B SaaS platform with multi-tenant architecture, built for scalability and enterprise features.

## Overview

This is a full-stack B2B SaaS application that provides:
- Multi-tenant organization management
- Role-based access control (RBAC)
- Subscription and billing management
- RESTful API backend
- Modern React frontend
- PostgreSQL database with migrations

## Architecture

### Tech Stack

**Backend:**
- Node.js with Express.js
- PostgreSQL database
- JWT-based authentication
- Prisma ORM
- Redis for caching/sessions

**Frontend:**
- React 18 with TypeScript
- Tailwind CSS for styling
- React Router for navigation
- Axios for API calls
- Context API for state management

**DevOps:**
- Docker & Docker Compose
- GitHub Actions for CI/CD
- Environment-based configuration

## Features

### Core B2B Features
- **Multi-tenancy**: Organizations with isolated data
- **User Management**: Invite users, manage roles and permissions
- **Authentication**: Email/password with JWT tokens
- **Authorization**: Role-based access control
- **Subscription Management**: Multiple pricing tiers
- **Team Collaboration**: Shared workspaces and resources

### API Features
- RESTful API design
- API rate limiting
- Request validation
- Error handling middleware
- API documentation (Swagger/OpenAPI)

## Project Structure

```
b2b-saas-platform/
├── backend/                 # Backend API server
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── models/         # Data models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Express middleware
│   │   ├── services/       # Business logic
│   │   ├── utils/          # Utility functions
│   │   └── config/         # Configuration files
│   ├── prisma/             # Database schema and migrations
│   ├── tests/              # Test files
│   └── package.json
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── contexts/       # React contexts
│   │   ├── services/       # API services
│   │   ├── utils/          # Utility functions
│   │   └── styles/         # CSS/Tailwind styles
│   └── package.json
├── docker-compose.yml      # Docker services configuration
└── docs/                   # Documentation
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Docker and Docker Compose
- PostgreSQL 14+
- Redis (optional, for caching)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd b2b-saas-platform
```

2. Install dependencies:
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

3. Set up environment variables:
```bash
# Backend
cp backend/.env.example backend/.env
# Edit backend/.env with your configuration

# Frontend
cp frontend/.env.example frontend/.env
# Edit frontend/.env with your configuration
```

4. Start with Docker Compose:
```bash
docker-compose up -d
```

5. Run database migrations:
```bash
cd backend
npm run migrate
```

6. Start development servers:
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### Default Access
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Documentation: http://localhost:5000/api-docs

## Development

### Running Tests
```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

### Database Migrations
```bash
cd backend
npm run migrate        # Run migrations
npm run migrate:reset  # Reset database
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Organizations
- `GET /api/organizations` - List user's organizations
- `POST /api/organizations` - Create organization
- `GET /api/organizations/:id` - Get organization details
- `PUT /api/organizations/:id` - Update organization
- `DELETE /api/organizations/:id` - Delete organization

### Users
- `GET /api/users` - List users in organization
- `POST /api/users/invite` - Invite user to organization
- `PUT /api/users/:id` - Update user details
- `DELETE /api/users/:id` - Remove user from organization

### Subscriptions
- `GET /api/subscriptions` - Get subscription details
- `POST /api/subscriptions` - Create subscription
- `PUT /api/subscriptions/:id` - Update subscription

## Deployment

### Environment Variables

**Backend:**
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret for JWT tokens
- `REDIS_URL` - Redis connection string
- `PORT` - Server port (default: 5000)

**Frontend:**
- `REACT_APP_API_URL` - Backend API URL
- `REACT_APP_ENV` - Environment (development/production)

### Docker Deployment
```bash
docker-compose -f docker-compose.prod.yml up -d
```

## Security Considerations

- All passwords are hashed using bcrypt
- JWT tokens for stateless authentication
- CORS configured for specific origins
- SQL injection protection via Prisma ORM
- XSS protection with input sanitization
- Rate limiting on API endpoints
- HTTPS enforcement in production

## Scaling Considerations

- Horizontal scaling via load balancer
- Database read replicas
- Redis for session/cache management
- CDN for static assets
- Microservices architecture (future)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - see LICENSE file for details

## Support

For support, email support@yoursaas.com or join our Slack community.
