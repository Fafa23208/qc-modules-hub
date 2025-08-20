#!/bin/bash

echo "🚀 Quick Start - QC Modules Hub"
echo "This script starts only the database and storage services"
echo "You can then run the web app locally with Node.js"

# Check Docker
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is required"
    exit 1
fi

# Create directories
mkdir -p tmp/uploads

# Start database and MinIO only
echo "🐳 Starting database and storage..."
docker-compose -f docker-compose.minimal.yml up -d

echo "⏳ Waiting for services..."
sleep 10

# Create MinIO bucket
echo "📦 Setting up storage bucket..."
docker run --rm --network $(basename "$PWD")_default \
  minio/mc:latest sh -c '
  mc alias set myminio http://minio:9000 minioadmin minioadmin &&
  mc mb myminio/qc-modules --ignore-existing &&
  mc policy set public myminio/qc-modules
' || echo "Note: Bucket setup may have failed, but continuing..."

echo ""
echo "✅ Services started!"
echo ""
echo "📊 Service Status:"
echo "   Database: http://localhost:5432 (PostgreSQL)"
echo "   Storage:  http://localhost:9001 (MinIO Console)"
echo "   Login:    minioadmin / minioadmin"
echo ""
echo "🔧 Next Steps:"
echo "   1. Install Node.js (if not installed)"
echo "   2. Run: npm install"
echo "   3. Copy: cp env.example .env"
echo "   4. Run: npx prisma migrate dev"
echo "   5. Run: npx prisma db seed"
echo "   6. Run: npm run dev"
echo "   7. Visit: http://localhost:3000"
echo ""
echo "🛑 To stop services: docker-compose -f docker-compose.minimal.yml down"
