const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();

// Security middleware
app.use(helmet());
app.use(cors({
  origin: [process.env.FRONTEND_URL, process.env.ADMIN_URL, process.env.STAFF_URL],
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use(limiter);

// Body parser
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Serve uploaded files
const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'API is running', timestamp: new Date() });
});

// Auth routes
app.use('/api/auth', require('./routes/auth.js'));

// Product routes
app.use('/api/products', require('./routes/products.js'));

// Category routes
app.use('/api/categories', require('./routes/categories.js'));

// Cart routes
app.use('/api/cart', require('./routes/cart.js'));

// Order routes
app.use('/api/orders', require('./routes/orders.js'));

// Payment routes
app.use('/api/payments', require('./routes/payments.js'));

// User routes
app.use('/api/users', require('./routes/users.js'));

// Admin routes
app.use('/api/admin', require('./routes/admin.js'));

// Staff routes
app.use('/api/staff', require('./routes/staff.js'));

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error'
  });
});

const PORT = process.env.PORT || 5000;
// Connect to database then start server
const connectDB = require('./config/database');

(async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`🚀 Takoma Mart API running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
})();

module.exports = app;
