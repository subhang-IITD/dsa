# Deployment Guide

This guide covers deploying the B2B SaaS platform to production.

## Prerequisites

- Node.js 18+ installed
- PostgreSQL 14+ database
- Redis instance (optional but recommended)
- Domain name configured
- SSL certificate

## Environment Setup

### Backend Environment Variables

Create a `.env` file in the backend directory:

```bash
# Production settings
NODE_ENV=production
PORT=5000

# Database - Use managed PostgreSQL
DATABASE_URL="postgresql://user:password@host:5432/database?schema=public"

# JWT - Generate strong secret
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRES_IN=7d

# Redis - Use managed Redis
REDIS_URL=redis://host:6379
REDIS_ENABLED=true

# CORS - Your frontend domain
CORS_ORIGIN=https://yourdomain.com

# Email - Configure SMTP
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=your-sendgrid-api-key
EMAIL_FROM=noreply@yourdomain.com

# Stripe - Production keys
STRIPE_SECRET_KEY=sk_live_your_key
STRIPE_WEBHOOK_SECRET=whsec_your_secret

# Application
APP_NAME=Your SaaS Platform
APP_URL=https://yourdomain.com
```

### Frontend Environment Variables

Create a `.env.production` file in the frontend directory:

```bash
REACT_APP_API_URL=https://api.yourdomain.com/api
REACT_APP_ENV=production
```

## Deployment Options

### Option 1: Traditional VPS (DigitalOcean, AWS EC2, etc.)

#### 1. Server Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Install Redis
sudo apt install -y redis-server

# Install Nginx
sudo apt install -y nginx

# Install PM2 for process management
sudo npm install -g pm2
```

#### 2. Database Setup

```bash
# Create database
sudo -u postgres psql
CREATE DATABASE b2b_saas;
CREATE USER saas_user WITH PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE b2b_saas TO saas_user;
\q
```

#### 3. Deploy Backend

```bash
# Clone repository
git clone <your-repo-url>
cd b2b-saas-platform/backend

# Install dependencies
npm ci --production

# Set up environment
cp .env.example .env
# Edit .env with production values

# Run migrations
npm run migrate:deploy

# Generate Prisma client
npm run prisma:generate

# Start with PM2
pm2 start src/index.js --name "saas-api"
pm2 save
pm2 startup
```

#### 4. Deploy Frontend

```bash
cd ../frontend

# Install dependencies
npm ci

# Build for production
npm run build

# Copy build to web server
sudo cp -r build/* /var/www/html/
```

#### 5. Configure Nginx

```bash
sudo nano /etc/nginx/sites-available/saas
```

```nginx
# Frontend
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml text/javascript;
}

# Backend API
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/saas /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 6. SSL with Let's Encrypt

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get certificates
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com -d api.yourdomain.com

# Auto-renewal
sudo systemctl enable certbot.timer
```

### Option 2: Docker Deployment

#### 1. Production Docker Compose

Create `docker-compose.prod.yml`:

```yaml
version: '3.8'

services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile.prod
    environment:
      DATABASE_URL: ${DATABASE_URL}
      JWT_SECRET: ${JWT_SECRET}
      REDIS_URL: redis://redis:6379
      NODE_ENV: production
    ports:
      - "5000:5000"
    restart: unless-stopped
    depends_on:
      - redis

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.prod
      args:
        REACT_APP_API_URL: https://api.yourdomain.com/api
    ports:
      - "80:80"
      - "443:443"
    restart: unless-stopped
    depends_on:
      - backend

  redis:
    image: redis:7-alpine
    restart: unless-stopped
    volumes:
      - redis_data:/data

volumes:
  redis_data:
```

#### 2. Deploy with Docker

```bash
# Build and start
docker-compose -f docker-compose.prod.yml up -d

# Run migrations
docker-compose -f docker-compose.prod.yml exec backend npm run migrate:deploy

# View logs
docker-compose -f docker-compose.prod.yml logs -f
```

### Option 3: Platform-as-a-Service (Heroku, Railway, Render)

#### Heroku Deployment

```bash
# Install Heroku CLI
curl https://cli-assets.heroku.com/install.sh | sh

# Login
heroku login

# Create apps
heroku create your-saas-api
heroku create your-saas-frontend

# Add PostgreSQL
heroku addons:create heroku-postgresql:hobby-dev -a your-saas-api

# Add Redis
heroku addons:create heroku-redis:hobby-dev -a your-saas-api

# Set environment variables
heroku config:set JWT_SECRET=your-secret -a your-saas-api
heroku config:set NODE_ENV=production -a your-saas-api

# Deploy backend
cd backend
git push heroku main

# Run migrations
heroku run npm run migrate:deploy -a your-saas-api

# Deploy frontend
cd ../frontend
git push heroku main
```

### Option 4: Cloud Platforms (AWS, GCP, Azure)

#### AWS Deployment

**Backend (Elastic Beanstalk):**
1. Create Elastic Beanstalk application
2. Choose Node.js platform
3. Upload backend code
4. Configure environment variables
5. Set up RDS for PostgreSQL
6. Set up ElastiCache for Redis

**Frontend (S3 + CloudFront):**
1. Build frontend: `npm run build`
2. Create S3 bucket
3. Upload build files to S3
4. Create CloudFront distribution
5. Point to S3 bucket
6. Configure custom domain

## Database Migrations

### Running Migrations

```bash
# Development
npm run migrate

# Production
npm run migrate:deploy
```

### Creating New Migrations

```bash
# Make changes to prisma/schema.prisma
# Then create migration
npx prisma migrate dev --name your_migration_name
```

## Monitoring

### PM2 Monitoring

```bash
# View process status
pm2 status

# View logs
pm2 logs saas-api

# View metrics
pm2 monit

# Restart app
pm2 restart saas-api
```

### Health Checks

Set up monitoring for:
- `GET /health` - API health check
- Database connectivity
- Redis connectivity
- Response times
- Error rates

### Recommended Tools
- **Sentry**: Error tracking
- **New Relic**: Application monitoring
- **DataDog**: Infrastructure monitoring
- **LogRocket**: Frontend monitoring

## Backup Strategy

### Database Backups

```bash
# Automated daily backups
0 2 * * * pg_dump -U saas_user b2b_saas > /backups/db_$(date +\%Y\%m\%d).sql
```

### Backup Verification
- Test restore process monthly
- Store backups in multiple locations
- Keep backups for 30 days minimum

## Security Checklist

- [ ] HTTPS enabled everywhere
- [ ] Strong JWT secret (32+ characters)
- [ ] Database credentials secured
- [ ] Environment variables not in code
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] Security headers configured (Helmet)
- [ ] Regular dependency updates
- [ ] SQL injection protection (Prisma)
- [ ] XSS protection
- [ ] CSRF protection for state-changing operations
- [ ] Regular security audits

## Performance Optimization

### Backend
- Enable Redis caching
- Use database connection pooling
- Implement API response caching
- Enable gzip compression
- Optimize database queries

### Frontend
- Use CDN for static assets
- Enable browser caching
- Minimize bundle size
- Implement code splitting
- Use lazy loading

## Scaling

### Horizontal Scaling
1. Deploy multiple API instances
2. Add load balancer
3. Use Redis for shared sessions
4. Enable database read replicas

### Vertical Scaling
1. Increase server resources
2. Optimize database queries
3. Add indexes
4. Implement caching

## Troubleshooting

### Common Issues

**Database Connection Failed:**
```bash
# Check database is running
systemctl status postgresql

# Check connection string
echo $DATABASE_URL

# Test connection
psql $DATABASE_URL
```

**Frontend Not Loading:**
```bash
# Check build exists
ls -la build/

# Check Nginx config
sudo nginx -t

# Check Nginx logs
sudo tail -f /var/log/nginx/error.log
```

**API 502 Error:**
```bash
# Check API is running
pm2 status

# Check API logs
pm2 logs saas-api

# Restart API
pm2 restart saas-api
```

## Rollback Procedure

```bash
# PM2 rollback
pm2 reload saas-api

# Git rollback
git revert HEAD
git push

# Database rollback
npm run migrate:reset
```

## Support

For deployment issues:
1. Check logs first
2. Review documentation
3. Search issues on GitHub
4. Contact support team
