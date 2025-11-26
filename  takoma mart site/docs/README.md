# Takoma Mart - Premium Grocery Ordering System

A complete, modern grocery ordering and management system built with React (frontend), Node.js/Express (backend), and MongoDB.

## 🎯 Features

### User Frontend
- ✅ White background with dark green/black text (premium design)
- ✅ Modern product cards with smooth animations
- ✅ Advanced search and category filtering
- ✅ Product details with ratings and reviews
- ✅ Shopping cart with notes support
- ✅ Multi-step checkout process
- ✅ Pickup time selection
- ✅ Order history and tracking
- ✅ User profile management
- ✅ Fully responsive (mobile & desktop)

### Admin Dashboard
- ✅ Clean, modernized interface
- ✅ Product management (CRUD)
- ✅ Category management
- ✅ Order management and status tracking
- ✅ User management and staff accounts
- ✅ Payment settings
- ✅ Promotions and coupons
- ✅ Analytics with charts
- ✅ Receipt viewer
- ✅ Mobile-friendly design

### Staff Dashboard
- ✅ Fast, simple order management UI
- ✅ Real-time order updates
- ✅ Status management (Pending → Preparing → Ready)
- ✅ Print receipt functionality
- ✅ Ready for pickup alerts
- ✅ Clean, intuitive layout

### Backend API
- ✅ Node.js + Express server
- ✅ Secure authentication with JWT
- ✅ OTP & email verification
- ✅ Product/Category management
- ✅ Cart system
- ✅ Order management
- ✅ Payment processing
- ✅ PDF receipts + email notifications
- ✅ Pickup flow management
- ✅ Real-time notifications

### Payment Integration
- ✅ Stripe
- ✅ PayPal
- ✅ CashApp
- ✅ Venmo
- ✅ Zelle
- ✅ Apple Pay
- ✅ Google Pay
- ✅ Cash on Pickup

### System Extras
- ✅ Email notifications
- ✅ Receipt inbox
- ✅ Print/Download PDF
- ✅ Advanced filtering & sorting
- ✅ Full-text search
- ✅ Deployment-ready
- ✅ Complete package

## 📁 Project Structure

```
takoma-mart/
├── backend/              # Node.js/Express API
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── config/          # Database & configuration
│   ├── server.js        # Main server file
│   └── package.json
├── frontend/            # React user app
│   ├── src/
│   │   ├── pages/       # User pages
│   │   ├── components/  # Reusable components
│   │   └── App.js
│   └── package.json
├── admin/               # React admin dashboard
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   └── App.js
│   └── package.json
├── staff/               # React staff dashboard
│   ├── src/
│   │   └── App.js
│   └── package.json
└── docs/                # Documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ and npm
- MongoDB
- Redis (optional, for caching)

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm start
```

The API will run on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

The app will run on `http://localhost:3000`

### Admin Dashboard Setup

```bash
cd admin
npm install
npm start
```

Admin runs on `http://localhost:3001`

### Staff Dashboard Setup

```bash
cd staff
npm install
npm start
```

Staff app runs on `http://localhost:3002`

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify` - Verify JWT token

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order details
- `GET /api/orders/user/:userId` - Get user orders
- `PUT /api/orders/:id/status` - Update order status

### Payments
- `POST /api/payments/stripe` - Stripe payment
- `POST /api/payments/paypal` - PayPal payment

### Admin
- `GET /api/admin/stats` - Dashboard stats
- `GET /api/admin/orders` - All orders
- `GET /api/admin/users` - All users

### Staff
- `GET /api/staff/orders/pending` - Pending orders
- `PUT /api/staff/orders/:id/status` - Update status

## 🛡️ Environment Variables

Create a `.env` file in the backend directory:

```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/takoma-mart
JWT_SECRET=your_secret_key
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
PAYPAL_CLIENT_ID=...
PAYPAL_SECRET=...
SMTP_HOST=smtp.gmail.com
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

## 🗄️ Database Models

### User
- firstName, lastName
- email, phone
- password (hashed)
- role (customer, staff, admin)
- addresses[]
- phoneVerified, emailVerified
- preferences

### Product
- name, description
- category, price
- discountPrice
- images[], thumbnail
- stock, sku
- rating, reviews[]
- isActive, isFeatured
- tags

### Order
- orderNumber
- userId
- items[]
- deliveryAddress
- pickupTime
- total, tax, discount
- paymentMethod, paymentStatus
- orderStatus
- timeline[]

## 📱 Responsive Design

All interfaces are fully responsive:
- **Mobile**: 320px - 640px
- **Tablet**: 641px - 1024px
- **Desktop**: 1025px+

## 🔐 Security Features

- JWT token authentication
- Password hashing with bcryptjs
- CORS protection
- Rate limiting on API
- Helmet.js security headers
- Input validation with Joi
- Secure payment processing

## 📊 Analytics & Reporting

- Real-time sales dashboard
- Monthly revenue charts
- Order trends
- User activity
- Product performance
- Payment breakdown

## 🎨 UI/UX Features

- Premium grocery theme
- Smooth animations with Framer Motion
- Dark/Light mode ready
- Accessible components
- Consistent branding
- Intuitive navigation
- Fast loading times

## 📦 Deployment

### Frontend/Admin/Staff
```bash
npm run build
# Deploy to Vercel, Netlify, or your hosting
```

### Backend
```bash
# Deploy to Heroku, AWS, or your server
npm start
```

## 📞 Support

For issues and questions:
- Email: support@takomamart.com
- Phone: (555) 123-4567
- Website: https://takomamart.com

## 📄 License

MIT License - See LICENSE.md for details

---

Built with ❤️ for Takoma Mart
