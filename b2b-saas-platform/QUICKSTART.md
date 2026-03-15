# Quick Start Guide

Get your B2B SaaS platform up and running in minutes!

## Prerequisites

- Docker and Docker Compose installed
- Node.js 18+ (for local development without Docker)
- Git

## Option 1: Quick Start with Docker (Recommended)

This is the fastest way to get started:

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd b2b-saas-platform

# 2. Set up environment files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# 3. Start all services
docker-compose up -d

# 4. Wait for services to be ready (30-60 seconds)
# You can check status with:
docker-compose ps

# 5. Run database migrations
docker-compose exec backend npm run migrate

# 6. (Optional) Seed the database with demo data
docker-compose exec backend npm run seed
```

That's it! Your application is now running:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Docs**: http://localhost:5000/api-docs

### Default Demo Credentials (after seeding)
- Email: `john@example.com`
- Password: `password123`

## Option 2: Local Development Setup

If you want to run services locally without Docker:

### Step 1: Install PostgreSQL and Redis

**On macOS (with Homebrew):**
```bash
brew install postgresql redis
brew services start postgresql
brew services start redis
```

**On Ubuntu/Debian:**
```bash
sudo apt install postgresql redis-server
sudo systemctl start postgresql redis-server
```

### Step 2: Set up Database

```bash
# Create database
psql postgres
CREATE DATABASE b2b_saas;
\q
```

### Step 3: Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Edit .env and update DATABASE_URL:
# DATABASE_URL="postgresql://postgres:postgres@localhost:5432/b2b_saas?schema=public"

# Run migrations
npm run migrate

# Generate Prisma client
npm run prisma:generate

# (Optional) Seed database
npm run seed

# Start development server
npm run dev
```

Backend will be running at http://localhost:5000

### Step 4: Frontend Setup

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Should already have correct local API URL

# Start development server
npm start
```

Frontend will be running at http://localhost:3000

## Testing the Application

### 1. Create an Account

1. Open http://localhost:3000
2. Click "create a new account"
3. Fill in the registration form
4. You'll be automatically logged in

### 2. Create an Organization

1. Click "Organizations" in the navigation
2. Click "Create Organization"
3. Fill in organization details
4. Your organization is created!

### 3. Invite Team Members

1. Go to your organization details
2. Click "Invite Member"
3. Enter email and select role
4. Note: The user must register first before they can be invited

### 4. Explore the API

Visit http://localhost:5000/api-docs to see the interactive API documentation.

## Common Commands

### Docker Commands

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# View logs for specific service
docker-compose logs -f backend

# Restart a service
docker-compose restart backend

# Rebuild after code changes
docker-compose up -d --build

# Run migrations
docker-compose exec backend npm run migrate

# Access backend shell
docker-compose exec backend sh

# Access PostgreSQL
docker-compose exec postgres psql -U postgres b2b_saas
```

### Backend Commands

```bash
cd backend

# Development mode with hot reload
npm run dev

# Run migrations
npm run migrate

# Reset database (CAUTION: deletes all data)
npm run migrate:reset

# Seed database
npm run seed

# Run tests
npm test

# Generate Prisma client
npm run prisma:generate
```

### Frontend Commands

```bash
cd frontend

# Development mode
npm start

# Build for production
npm run build

# Run tests
npm test
```

## Troubleshooting

### Port Already in Use

If you get "port already in use" errors:

```bash
# Check what's using the port
lsof -i :3000  # or :5000, :5432, etc.

# Stop the process or change port in .env files
```

### Database Connection Failed

```bash
# Check PostgreSQL is running
docker-compose ps postgres
# or
systemctl status postgresql

# Check DATABASE_URL in backend/.env is correct
```

### Frontend Can't Connect to Backend

1. Check backend is running: http://localhost:5000/health
2. Check REACT_APP_API_URL in frontend/.env
3. Check CORS_ORIGIN in backend/.env

### Docker Issues

```bash
# Remove all containers and start fresh
docker-compose down -v
docker-compose up -d --build
```

### Module Not Found Errors

```bash
# Reinstall dependencies
cd backend
rm -rf node_modules package-lock.json
npm install

cd ../frontend
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

1. **Read the Documentation**
   - [API Documentation](docs/API.md) - Learn about all available endpoints
   - [Architecture](docs/ARCHITECTURE.md) - Understand the system design
   - [Deployment](docs/DEPLOYMENT.md) - Deploy to production

2. **Customize Your Platform**
   - Update branding in frontend
   - Add your custom features
   - Configure email service
   - Set up payment integration

3. **Security**
   - Change default JWT secret
   - Set up proper CORS origins
   - Configure rate limiting
   - Enable HTTPS in production

4. **Monitoring**
   - Set up error tracking (Sentry)
   - Configure logging
   - Add health checks
   - Monitor performance

## Getting Help

- **Documentation**: Check the `docs/` folder
- **Issues**: Open an issue on GitHub
- **Community**: Join our Discord/Slack
- **Email**: support@yoursaas.com

## What's Included?

This platform includes:

- ✅ User authentication (register, login, JWT)
- ✅ Multi-tenant organizations
- ✅ Role-based access control (OWNER, ADMIN, MEMBER, VIEWER)
- ✅ Team member management
- ✅ Subscription management
- ✅ RESTful API with Swagger docs
- ✅ React frontend with Tailwind CSS
- ✅ PostgreSQL database with Prisma ORM
- ✅ Redis caching support
- ✅ Docker setup for easy deployment
- ✅ Comprehensive documentation

Happy building! 🚀
