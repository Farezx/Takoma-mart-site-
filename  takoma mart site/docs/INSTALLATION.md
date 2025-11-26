# Installation & Setup Guide

## Quick Start

### 1. Prerequisites
- Node.js 14+ (https://nodejs.org/)
- MongoDB (https://www.mongodb.com/try/download/community)
- npm or yarn

### 2. Clone & Install

```bash
# Backend
cd takoma-mart/backend
npm install

# Frontend
cd ../frontend
npm install

# Admin
cd ../admin
npm install

# Staff
cd ../staff
npm install
```

### 3. Configure Environment

Backend (.env):
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/takoma-mart
JWT_SECRET=your_secret_here
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

### 4. Run Applications

Terminal 1 (Backend):
```bash
cd backend
npm start
```

Terminal 2 (Frontend):
```bash
cd frontend
npm start
```

Terminal 3 (Admin):
```bash
cd admin
npm start
```

Terminal 4 (Staff):
```bash
cd staff
npm start
```

## Using Docker

```bash
docker-compose up --build
```

## API Testing

Use Postman or curl:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "5551234567",
    "password": "password123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'

# Get Products
curl http://localhost:5000/api/products
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in .env

### Port Already in Use
- Change PORT in .env
- Or kill process: `lsof -i :5000` then `kill -9 <PID>`

### Dependencies Not Installing
```bash
rm -rf node_modules package-lock.json
npm install
```

## Production Deployment

See DEPLOYMENT.md for detailed deployment instructions.
