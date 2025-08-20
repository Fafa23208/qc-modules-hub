#!/bin/bash

# QC Modules Hub Setup Script

set -e

echo "🚀 Setting up QC Modules Hub..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Check if .env file exists
if [ ! -f .env ]; then
    if [ -f env.example ]; then
        echo "📝 Creating .env file from env.example..."
        cp env.example .env
        echo "⚠️  Please edit .env file with your configuration before running the application."
    else
        echo "❌ No .env file found and no env.example to copy from."
        exit 1
    fi
fi

# Create necessary directories
echo "📁 Creating directories..."
mkdir -p nginx/ssl
mkdir -p scripts/sample-modules
mkdir -p tmp/uploads

# Generate self-signed SSL certificates for development
if [ ! -f nginx/ssl/cert.pem ]; then
    echo "🔐 Generating self-signed SSL certificates..."
    openssl req -x509 -newkey rsa:4096 -keyout nginx/ssl/key.pem -out nginx/ssl/cert.pem -days 365 -nodes -subj "/C=US/ST=State/L=City/O=Organization/CN=localhost"
fi

# Build and start services
echo "🐳 Building and starting services..."
docker-compose up --build -d

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 10

# Check if services are running
echo "🔍 Checking service status..."
if docker-compose ps | grep -q "Up"; then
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
    echo "📖 Next steps:"
    echo "   1. Visit http://localhost:3000 to access the application"
    echo "   2. Login with the admin account"
    echo "   3. Change the admin password in the profile settings"
    echo "   4. Start uploading modules!"
else
    echo "❌ Some services failed to start. Check logs with: docker-compose logs"
    exit 1
fi

echo ""
echo "🎉 Setup complete! QC Modules Hub is ready to use."
