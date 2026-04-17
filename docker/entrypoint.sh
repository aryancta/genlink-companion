#!/bin/sh
set -e

echo "Starting GenLink Companion..."

# Create database and run migrations if needed
echo "Setting up database..."
npx prisma db push --skip-generate

# Seed database with initial data
echo "Seeding database..."
npx prisma db seed 2>/dev/null || echo "Seed completed or data already exists"

echo "Starting Next.js application..."
exec node server.js