## Takoma Mart - Features & Technical Details

### 🎨 Frontend (User App)

**Technology Stack:**
- React 18.2
- Tailwind CSS
- Framer Motion (animations)
- React Router
- Axios
- Zustand (state management)

**Key Features:**
- Responsive design (mobile-first)
- Product catalog with filters
- Advanced search
- Shopping cart
- Multi-step checkout
- Order tracking
- User authentication
- Profile management
- White theme with green accents

**Pages:**
- Home (landing page)
- Products (catalog)
- Product Detail (with reviews)
- Cart (with order summary)
- Checkout (4-step process)
- Order History
- User Profile
- Login/Register

---

### 👨‍💼 Admin Dashboard

**Technology Stack:**
- React 18.2
- Tailwind CSS
- Recharts (data visualization)
- React Router
- Axios

**Features:**
- Dashboard with KPIs
- Product management (CRUD)
- Order management
- User management
- Staff account management
- Sales analytics
- Revenue charts
- Order status tracking
- Settings management

**Pages:**
- Dashboard (overview)
- Products (manage inventory)
- Orders (manage orders)
- Users (customer management)
- Analytics (reports)
- Settings (configuration)

---

### 👷 Staff Dashboard

**Technology Stack:**
- React 18.2
- Tailwind CSS
- React Icons

**Features:**
- Real-time order queue
- Quick status updates
- Print receipts
- Order alerts
- Simple, fast UI
- No distractions

**Order States:**
- Pending (new order)
- Preparing (in progress)
- Ready (awaiting pickup)
- Cancelled (rejected)

---

### 🔧 Backend API

**Technology Stack:**
- Node.js 18+
- Express.js
- MongoDB
- JWT Authentication
- Stripe/PayPal SDKs
- Nodemailer
- Redis (optional)

**Core Modules:**

1. **Authentication**
   - User registration
   - Email verification
   - OTP verification
   - JWT tokens
   - Password reset

2. **Products**
   - CRUD operations
   - Category management
   - Search & filtering
   - Image management
   - Stock tracking
   - Reviews & ratings

3. **Orders**
   - Order creation
   - Status management
   - Timeline tracking
   - Order history
   - Receipt generation

4. **Payments**
   - Stripe integration
   - PayPal integration
   - Payment status tracking
   - Transaction logging
   - Refund management

5. **Users**
   - Profile management
   - Address management
   - Preference settings
   - Order history
   - Loyalty points (future)

6. **Admin**
   - Dashboard stats
   - Analytics
   - User management
   - Staff management
   - Promotion management

7. **Staff**
   - Order queue
   - Status updates
   - Receipt printing
   - Alerts

---

### 📊 Database Schema

```
Users
├── _id
├── firstName, lastName
├── email (unique)
├── phone
├── password (hashed)
├── role (customer/staff/admin)
├── addresses (array)
├── profileImage
├── phoneVerified
├── emailVerified
├── preferences
├── createdAt, updatedAt

Products
├── _id
├── name
├── description
├── category (ref)
├── price
├── discountPrice
├── images (array)
├── stock
├── sku (unique)
├── rating (0-5)
├── reviews (array)
├── isActive
├── isFeatured
├── tags
├── createdAt, updatedAt

Orders
├── _id
├── orderNumber (unique)
├── userId (ref)
├── items (array)
├── deliveryAddress
├── pickupTime
├── subtotal, tax, discount
├── total
├── paymentMethod
├── paymentStatus
├── orderStatus
├── timeline (array)
├── receipt (URL)
├── notes
├── createdAt, updatedAt
```

---

### 🔐 Security Implementation

1. **Authentication**
   - JWT with 7-day expiration
   - Bcrypt password hashing (10 rounds)
   - Refresh token mechanism

2. **Authorization**
   - Role-based access control (RBAC)
   - Admin-only routes
   - Staff-only routes
   - Customer-specific data access

3. **API Security**
   - CORS with specific origins
   - Rate limiting (100 req/15min)
   - Input validation with Joi
   - HELMET.js security headers
   - XSS protection

4. **Data Protection**
   - MongoDB indexing
   - Field-level encryption (passwords)
   - HTTPS/SSL in production
   - Secure payment processing

---

### 🚀 Performance Optimization

1. **Frontend**
   - Code splitting with React.lazy()
   - Image lazy loading
   - Memoized components
   - Optimized bundle size

2. **Backend**
   - Database indexing
   - Connection pooling
   - Response caching
   - Pagination
   - Query optimization

3. **Deployment**
   - CDN for static assets
   - Gzip compression
   - Database backups
   - Load balancing

---

### 📦 File Structure

```
takoma-mart/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── orders.js
│   │   ├── payments.js
│   │   ├── admin.js
│   │   └── staff.js
│   ├── config/
│   │   └── database.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── admin/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   └── App.js
│   └── package.json
├── staff/
│   ├── src/
│   │   └── App.js
│   └── package.json
├── docs/
│   ├── README.md
│   ├── INSTALLATION.md
│   └── DEPLOYMENT.md
├── docker-compose.yml
├── package.json
└── install.sh
```

---

### 🌐 API Endpoints Summary

**Auth (10 endpoints)**
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/verify-email
- POST /api/auth/verify-otp
- POST /api/auth/refresh-token
- POST /api/auth/logout
- GET /api/auth/verify

**Products (7 endpoints)**
- GET /api/products
- GET /api/products/:id
- POST /api/products
- PUT /api/products/:id
- DELETE /api/products/:id
- GET /api/categories
- POST /api/categories

**Orders (8 endpoints)**
- POST /api/orders
- GET /api/orders/:id
- GET /api/orders/user/:userId
- PUT /api/orders/:id/status
- DELETE /api/orders/:id
- GET /api/orders/search
- POST /api/orders/:id/receipt
- GET /api/orders/:id/receipt

**Payments (4 endpoints)**
- POST /api/payments/stripe
- POST /api/payments/paypal
- GET /api/payments/:id
- POST /api/payments/:id/refund

**Users (6 endpoints)**
- GET /api/users/:id
- PUT /api/users/:id
- POST /api/users/:id/addresses
- PUT /api/users/:id/addresses/:addressId
- DELETE /api/users/:id/addresses/:addressId
- POST /api/users/:id/preferences

**Admin (8 endpoints)**
- GET /api/admin/stats
- GET /api/admin/orders
- GET /api/admin/users
- POST /api/admin/promotions
- PUT /api/admin/promotions/:id
- DELETE /api/admin/promotions/:id
- GET /api/admin/analytics
- POST /api/admin/reports

**Staff (5 endpoints)**
- GET /api/staff/orders/pending
- PUT /api/staff/orders/:id/status
- GET /api/staff/orders/:id/receipt
- POST /api/staff/orders/:id/print
- GET /api/staff/alerts

**Total: 48 API Endpoints**

---

This comprehensive system provides a complete solution for modern grocery shopping with professional admin and staff tools.
