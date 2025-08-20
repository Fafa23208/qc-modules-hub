# QC Modules Hub

A comprehensive platform for sharing and discovering quantum chemistry and materials modeling automation modules. Built with Next.js, PostgreSQL, and designed for the computational chemistry community.

## 🚀 Features

- **Module Repository**: Browse and download backends and analysers for various quantum chemistry packages
- **Version Management**: Complete version history with semantic versioning support
- **User Authentication**: JWT-based authentication with role-based access control
- **File Upload & Validation**: Secure module upload with automatic validation
- **Admin Dashboard**: Complete administrative interface for module approval and management
- **RESTful API**: Full REST API for programmatic access
- **Responsive Design**: Modern, mobile-friendly interface built with Tailwind CSS
- **Documentation**: Comprehensive guides and API documentation

## 🏗️ Architecture

- **Frontend**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes with Prisma ORM
- **Database**: PostgreSQL with comprehensive schema
- **Storage**: S3-compatible object storage (MinIO)
- **Authentication**: JWT with HTTP-only cookies
- **Security**: CSRF protection, rate limiting, input validation
- **Deployment**: Docker Compose with Nginx reverse proxy

## 📋 Prerequisites

- Node.js 18+ 
- Docker and Docker Compose
- PostgreSQL 15+ (if running locally)
- MinIO or S3-compatible storage

## 🚀 Quick Start

### 1. Clone and Setup

```bash
git clone <repository-url>
cd qc-modules-hub
cp env.example .env.local
```

### 2. Configure Environment

Edit `.env.local` with your settings:

```bash
# Database
DATABASE_URL="postgresql://qc_user:qc_password@localhost:5432/qc_modules_hub"

# JWT Secret (generate a secure random string)
JWT_SECRET="your-super-secret-jwt-key-change-in-production"

# Storage
S3_ENDPOINT="http://localhost:9000"
S3_ACCESS_KEY="minioadmin"
S3_SECRET_KEY="minioadmin"
S3_BUCKET_NAME="qc-modules"

# Admin Account
ADMIN_EMAIL="admin@qc-modules.com"
ADMIN_PASSWORD="admin123"  # Change immediately!
```

### 3. Start with Docker Compose

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f web

# Stop services
docker-compose down
```

### 4. Access the Application

- **Web Interface**: http://localhost:3000
- **MinIO Console**: http://localhost:9001 (minioadmin/minioadmin)
- **Admin Dashboard**: http://localhost:3000/admin (use admin credentials)

## 🛠️ Development Setup

### Local Development

```bash
# Install dependencies
npm install

# Setup database
npx prisma migrate dev
npx prisma db seed

# Start development server
npm run dev
```

### Database Operations

```bash
# Reset database
npx prisma migrate reset

# View database
npx prisma studio

# Generate client
npx prisma generate
```

## 📁 Project Structure

```
qc-modules-hub/
├── src/
│   ├── app/                 # Next.js app router pages
│   │   ├── api/            # API routes
│   │   ├── modules/        # Module pages
│   │   └── admin/          # Admin dashboard
│   ├── components/         # React components
│   │   ├── ui/            # Base UI components
│   │   ├── common/        # Shared components
│   │   └── modules/       # Module-specific components
│   ├── lib/               # Utility libraries
│   └── types/             # TypeScript type definitions
├── prisma/                # Database schema and migrations
├── docker-compose.yml     # Development environment
└── nginx/                 # Production proxy config
```

## 🔐 Security Features

- **Authentication**: JWT tokens with HTTP-only cookies
- **Authorization**: Role-based access control (Admin, Maintainer, Contributor, Viewer)
- **CSRF Protection**: Anti-CSRF tokens for state-changing operations
- **Rate Limiting**: Configurable rate limits for API endpoints
- **Input Validation**: Comprehensive validation using Zod schemas
- **File Security**: Archive validation and malware scanning placeholders
- **SQL Injection Prevention**: Parameterized queries via Prisma

## 📖 API Documentation

### Authentication

```bash
# Login
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "password"
}

# Register
POST /api/auth/register
{
  "email": "user@example.com",
  "password": "password",
  "displayName": "User Name"
}

# Get current user
GET /api/auth/me
```

### Modules

```bash
# List modules
GET /api/modules?kind=backend&query=orca&sort=downloads

# Get module details
GET /api/modules/{slug}

# Upload module version
POST /api/modules/{slug}/versions
# (multipart form with file and metadata)

# Download module
GET /api/modules/{slug}/download/{version}
```

### Admin

```bash
# Approve module version
POST /api/admin/modules/{slug}/approve/{version}

# Reject module version  
POST /api/admin/modules/{slug}/reject/{version}
{
  "reason": "Rejection reason"
}

# Get statistics
GET /api/admin/stats
```

## 🗄️ Database Schema

Key entities:
- **Users**: Authentication and profile information
- **Modules**: Module metadata and descriptions
- **ModuleVersions**: Version-specific information and files
- **Reviews**: User ratings and comments
- **Releases**: QC framework releases

## 📦 Module Package Format

Modules must be packaged as `.tar.gz` files with a `module.toml` manifest:

```toml
name = "ORCAClassic"
kind = "backend"              # "backend" | "analyser"
version = "1.2.3"
license = "MIT"
language = "Python"
supported_engines = ["ORCA"]
min_qc_version = "0.8.0"

[entrypoint]
file = "src/orca_backend.py"
class = "ORCABackend"

[meta]
author = "Alice"
homepage = "https://example.com"
description = "ORCA backend with parallel execution support"

[dependencies]
python = ">=3.9"
orca = ">=6.0.0"
```

## 🚀 Deployment

### Production Deployment

1. **Setup SSL certificates** in `nginx/ssl/`
2. **Configure environment variables** for production
3. **Deploy with production profile**:

```bash
# Production deployment
docker-compose --profile production up -d

# SSL certificate setup (example with Let's Encrypt)
docker run --rm -v $(pwd)/nginx/ssl:/etc/letsencrypt certbot/certbot \
  certonly --standalone -d your-domain.com
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | Required |
| `JWT_SECRET` | JWT signing secret | Required |
| `S3_ENDPOINT` | S3 endpoint URL | `http://localhost:9000` |
| `S3_ACCESS_KEY` | S3 access key | `minioadmin` |
| `S3_SECRET_KEY` | S3 secret key | `minioadmin` |
| `MAX_FILE_SIZE` | Max upload size in bytes | `209715200` (200MB) |
| `ADMIN_EMAIL` | Initial admin email | `admin@qc-modules.com` |
| `ADMIN_PASSWORD` | Initial admin password | `admin123` |

### Health Checks

- **Application**: http://localhost:3000/api/health
- **Database**: Built-in PostgreSQL health check
- **Storage**: MinIO health endpoint

## 🧪 Testing

```bash
# Run tests
npm test

# Run with coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 Module Development

### Creating a Backend Module

1. **Create module structure**:
```
my-backend/
├── module.toml
├── README.md
├── src/
│   └── backend.py
└── tests/
    └── test_backend.py
```

2. **Package for upload**:
```bash
tar -czf my-backend-1.0.0.tar.gz -C my-backend .
```

3. **Upload via web interface** or API

### Creating an Analyser Module

Similar structure but with `kind = "analyser"` in `module.toml`.

## 🐛 Troubleshooting

### Common Issues

**Database connection failed**
```bash
# Check database status
docker-compose ps db
docker-compose logs db
```

**File upload fails**
- Check file size limits in environment variables
- Verify MinIO is running and accessible
- Check network connectivity between services

**Authentication issues**
- Verify JWT_SECRET is set correctly
- Check cookie settings in browser
- Ensure HTTPS in production

### Log Locations

- **Application logs**: `docker-compose logs web`
- **Database logs**: `docker-compose logs db`
- **Storage logs**: `docker-compose logs minio`
- **Nginx logs**: `/var/log/nginx/` in nginx container

## 📊 Monitoring

The application includes built-in monitoring endpoints:

- **Health check**: `/api/health`
- **Metrics**: Available through admin dashboard
- **Performance**: Built-in Next.js analytics

## 🔄 Backup and Recovery

### Database Backup
```bash
# Create backup
docker-compose exec db pg_dump -U qc_user qc_modules_hub > backup.sql

# Restore backup
docker-compose exec -T db psql -U qc_user qc_modules_hub < backup.sql
```

### File Storage Backup
```bash
# Backup MinIO data
docker run --rm -v qc-modules-hub_minio_data:/data -v $(pwd):/backup alpine \
  tar czf /backup/minio-backup.tar.gz -C /data .
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built for the computational chemistry and materials science community
- Inspired by npm, PyPI, and other package managers
- Uses open-source technologies: Next.js, PostgreSQL, MinIO

## 📞 Support

- **Documentation**: [Project Wiki](wiki-url)
- **Issues**: [GitHub Issues](issues-url)
- **Discussions**: [GitHub Discussions](discussions-url)
- **Email**: support@qc-modules.com

---

**Ready to get started?** Run `docker-compose up -d` and visit http://localhost:3000!

For detailed documentation, visit our [wiki](wiki-url) or check the inline API documentation at `/api/docs` (when implemented).
