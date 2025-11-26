#!/bin/bash

# Takoma Mart - Complete Installation Script

set -e

echo "🚀 Takoma Mart Installation Script"
echo "===================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it first."
    exit 1
fi

echo "✓ Node.js $(node --version) installed"

# Create main directory if it doesn't exist
cd "$(dirname "$0")"

# Install Backend
echo ""
echo "📦 Installing Backend..."
cd backend
npm install
echo "✓ Backend dependencies installed"

# Install Frontend
echo ""
echo "📦 Installing Frontend..."
cd ../frontend
npm install
echo "✓ Frontend dependencies installed"

# Install Admin
echo ""
echo "📦 Installing Admin Dashboard..."
cd ../admin
npm install
echo "✓ Admin dependencies installed"

# Install Staff
echo ""
echo "📦 Installing Staff Dashboard..."
cd ../staff
npm install
echo "✓ Staff dependencies installed"

# Create env file if it doesn't exist
if [ ! -f ../backend/.env ]; then
    echo ""
    echo "📝 Creating .env file..."
    cp ../backend/.env.example ../backend/.env
    echo "✓ .env file created. Please edit it with your configuration."
fi

echo ""
echo "========================================"
echo "✅ Installation Complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Edit backend/.env with your configuration"
echo "2. Start MongoDB: mongod"
echo "3. Run backend: cd backend && npm start"
echo "4. Run frontend: cd frontend && npm start"
echo "5. Run admin: cd admin && npm start"
echo "6. Run staff: cd staff && npm start"
echo ""
echo "Happy coding! 🎉"
