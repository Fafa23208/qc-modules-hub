#!/bin/sh

# Exit on any error
set -e

echo "Starting QC Modules Hub..."

# Wait for database to be ready
echo "Waiting for database..."
until curl -s -f "postgresql://$DATABASE_URL" > /dev/null 2>&1 || nc -z db 5432; do
  echo "Database is unavailable - sleeping"
  sleep 1
done
echo "Database is ready!"

# Run database migrations
echo "Running database migrations..."
npx prisma migrate deploy

# Seed database if it's empty
echo "Checking if database needs seeding..."
if [ "$SEED_DATABASE" = "true" ] || [ -z "$(npx prisma db execute --stdin <<< 'SELECT COUNT(*) FROM users;' 2>/dev/null)" ]; then
  echo "Seeding database..."
  npx prisma db seed
fi

# Start the application
echo "Starting application..."
exec "$@"
