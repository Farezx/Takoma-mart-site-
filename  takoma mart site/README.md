# Takoma Mart - Complete Grocery Ordering System

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-14+-green)
![React](https://img.shields.io/badge/react-18.2-blue)

A complete, production-ready grocery ordering and management system with modern UI/UX and powerful backend.

## 🌟 Key Features

### 🛒 User Frontend
- **Premium Design**: White background with dark green/black text
- **Responsive**: Mobile, tablet, and desktop optimized
- **Product Catalog**: Browse 1000+ products with advanced filtering
- **Shopping Cart**: Add items with quantity and special notes
- **Smart Checkout**: 4-step multi-method checkout process
- **Order Management**: Track orders in real-time
- **User Accounts**: Secure authentication and profile management
- **Smooth Animations**: Framer Motion for fluid interactions

### 👨‍💼 Admin Dashboard
- **Analytics**: Real-time sales and revenue tracking
- **Product Management**: Full CRUD with image uploads
- **Order Management**: Status tracking and fulfillment
- **User Management**: Customer and staff administration
- **Payment Settings**: Multiple payment method configuration
- **Promotions**: Create and manage coupons and discounts
- **Charts**: Visual analytics with Recharts
- **Mobile Friendly**: Works on all devices

### 👷 Staff Dashboard
- **Order Queue**: Real-time order management
- **Status Updates**: Quick status changes (Pending → Preparing → Ready)
- **Receipt Printing**: Print orders immediately
- **Alerts**: Visual and audio notifications
- **Simple UI**: Minimal distractions, maximum efficiency

### 🔧 Backend API
- **Node.js + Express**: Fast, scalable server
- **MongoDB**: Flexible data storage
- **JWT Auth**: Secure token-based authentication
- **Multiple Payments**: Stripe, PayPal, CashApp, Venmo, Zelle, Apple Pay, Google Pay
- **Email Integration**: Notifications and receipt delivery
- **PDF Generation**: Automatic receipt creation
- **Real-time Updates**: Socket.io support

## 📦 What's Included

```
✅ 4 Complete React Applications
✅ Node.js API with 48+ Endpoints
✅ MongoDB Database Models
✅ Docker & Docker Compose
✅ Complete Documentation
✅ Production Ready
✅ Deployment Guides
✅ Installation Scripts
✅ Development Tools
```

## 🚀 Quick Start

### Prerequisites
- Node.js 14+
- MongoDB
- npm or yarn

### Installation (2 minutes)

```bash
# Automatic (Unix/Linux/Mac)
chmod +x install.sh
./install.sh

# Or Manual
npm run install-all

# Then start all services
npm run dev
```

On Windows, use `install.bat`

### Access Applications

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3000 | Customer shopping |
| Admin | http://localhost:3001 | Store management |
| Staff | http://localhost:3002 | Order preparation |
| API | http://localhost:5000 | Backend server |

## 📁 Project Structure

```
takoma-mart/
├── backend/              # Node.js API
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── config/          # Configuration
│   └── server.js
├── frontend/            # React user app
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   └── App.js
├── admin/               # React admin dashboard
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   └── App.js
├── staff/               # React staff dashboard
│   └── src/
├── docs/                # Documentation
└── docker-compose.yml   # Docker configuration
```

## 🔌 API Endpoints

### Authentication (7 endpoints)
- POST `/api/auth/register` - User registration
- POST `/api/auth/login` - User login
- GET `/api/auth/verify` - Verify token

### Products (6 endpoints)
- GET `/api/products` - List products
- GET `/api/products/:id` - Product detail
- POST `/api/products` - Create product
- PUT `/api/products/:id` - Update product
- DELETE `/api/products/:id` - Delete product

### Orders (5 endpoints)
- POST `/api/orders` - Create order
- GET `/api/orders/:id` - Order detail
- GET `/api/orders/user/:userId` - User orders
- PUT `/api/orders/:id/status` - Update status

### Payments (2 endpoints)
- POST `/api/payments/stripe` - Stripe payment
- POST `/api/payments/paypal` - PayPal payment

And many more... See docs/TECHNICAL.md for complete API reference.

## 🔐 Security Features

✅ JWT Token Authentication  
✅ Bcrypt Password Hashing  
✅ CORS Protection  
✅ Rate Limiting  
✅ Input Validation  
✅ Helmet.js Security Headers  
✅ SSL/TLS Ready  

## 💳 Payment Methods

- **Stripe** - Credit/Debit cards
- **PayPal** - PayPal accounts
- **CashApp** - CashApp transfers
- **Venmo** - Venmo transfers
- **Zelle** - Zelle transfers
- **Apple Pay** - Apple digital wallet
- **Google Pay** - Google digital wallet
- **Cash** - On-location payment

## 📊 Technology Stack

### Frontend
- React 18.2
- Tailwind CSS
- Framer Motion
- Axios
- React Router

### Admin & Staff
- React 18.2
- Tailwind CSS
- Recharts (Admin)
- React Icons

### Backend
- Node.js 18+
- Express.js
- MongoDB
- JWT
- Stripe SDK
- Nodemailer

## 📚 Documentation

- **[README.md](docs/README.md)** - Full feature documentation
- **[QUICKSTART.md](QUICKSTART.md)** - Get started in 2 minutes
- **[INSTALLATION.md](docs/INSTALLATION.md)** - Detailed setup guide
- **[DEPLOYMENT.md](docs/DEPLOYMENT.md)** - Production deployment
- **[DEVELOPMENT.md](docs/DEVELOPMENT.md)** - Development guide
- **[TECHNICAL.md](docs/TECHNICAL.md)** - Architecture & API reference

## 🐳 Docker Setup

```bash
# Start all services with Docker
docker-compose up --build

# Stop services
docker-compose down
```

## 📱 Responsive Design

- **Mobile**: 320px - 640px ✓
- **Tablet**: 641px - 1024px ✓
- **Desktop**: 1025px+ ✓

## 🎯 Performance

- Optimized images
- Code splitting
- Database indexing
- Response caching
- Gzip compression

## 🚀 Deployment

### Heroku
```bash
heroku create takoma-mart-api
git push heroku main
```

### AWS
```bash
# Use EC2 + RDS for production
```

### DigitalOcean
```bash
# Docker deployment ready
```

See DEPLOYMENT.md for detailed instructions.

## 📞 Support

- Email: support@takomamart.com
- Phone: (202) 204-2188
- Website: https://takomamart.com

## 📄 License

MIT License - See LICENSE.md

## 🎉 Contributing

Contributions welcome! Please see DEVELOPMENT.md for guidelines.

## ⭐ Credits

Built with ❤️ for Takoma Mart

---

**Ready to launch?** See [QUICKSTART.md](QUICKSTART.md) to get started in 2 minutes!
