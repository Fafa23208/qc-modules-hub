#!/bin/bash

# QC Modules Hub Development Startup Script

set -e

echo "🚀 Starting QC Modules Hub in Development Mode..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Create necessary directories
echo "📁 Creating directories..."
mkdir -p tmp/uploads
mkdir -p nginx/ssl

# Check if .env file exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cat > .env << EOF
DATABASE_URL="postgresql://qc_user:qc_password@localhost:5432/qc_modules_hub"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
NEXTAUTH_SECRET="your-nextauth-secret"
NEXTAUTH_URL="http://localhost:3000"
S3_ENDPOINT="http://localhost:9000"
S3_ACCESS_KEY="minioadmin"
S3_SECRET_KEY="minioadmin"
S3_BUCKET_NAME="qc-modules"
S3_REGION="us-east-1"
S3_FORCE_PATH_STYLE="true"
MAX_FILE_SIZE="209715200"
ADMIN_EMAIL="admin@qc-modules.com"
ADMIN_PASSWORD="admin123"
EOF
    echo "✅ Created .env file with default values"
fi

# Start services step by step
echo "🐳 Starting database..."
docker-compose -f docker-compose.simple.yml up -d db

echo "⏳ Waiting for database to be ready..."
sleep 10

echo "🗄️ Starting MinIO storage..."
docker-compose -f docker-compose.simple.yml up -d minio

echo "⏳ Waiting for MinIO to be ready..."
sleep 5

# Create MinIO bucket
echo "📦 Creating MinIO bucket..."
docker run --rm --network web-orca_default \
  minio/mc:latest sh -c '
  mc alias set myminio http://minio:9000 minioadmin minioadmin &&
  mc mb myminio/qc-modules --ignore-existing &&
  mc policy set public myminio/qc-modules
' || echo "Note: Bucket creation might have failed, but that's okay if it already exists"

echo "🌐 Starting web application..."
docker-compose -f docker-compose.simple.yml up -d web

echo "⏳ Waiting for application to start..."
sleep 15

# Check if services are running
echo "🔍 Checking service status..."
if docker-compose -f docker-compose.simple.yml ps | grep -q "Up"; then
    echo "✅ Services are running!"
    echo ""
    echo "🌐 Application URLs:"
    echo "   Web Interface: http://localhost:3000"
    echo "   MinIO Console: http://localhost:9001 (minioadmin/minioadmin)"
    echo ""
    echo "👤 Default Admin Account:"
    echo "   Email: admin@qc-modules.com"
    echo "   Password: admin123"
    echo "   ⚠️  Please change the admin password immediately!"
    echo ""
    echo "📖 Useful commands:"
    echo "   View logs: docker-compose -f docker-compose.simple.yml logs -f web"
    echo "   Stop services: docker-compose -f docker-compose.simple.yml down"
    echo "   Restart: docker-compose -f docker-compose.simple.yml restart web"
else
    echo "❌ Some services failed to start. Check logs with:"
    echo "   docker-compose -f docker-compose.simple.yml logs"
    exit 1
fi

echo ""
echo "🎉 Development environment is ready!"
