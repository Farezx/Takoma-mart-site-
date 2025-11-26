const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    unique: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  items: [{
    productId: mongoose.Schema.Types.ObjectId,
    name: String,
    price: Number,
    quantity: Number,
    subtotal: Number,
  }],
  deliveryAddress: {
    street: String,
    city: String,
    state: String,
    zip: String,
  },
  pickupTime: Date,
  notes: String,
  subtotal: Number,
  tax: Number,
  deliveryFee: Number,
  discount: Number,
  total: Number,
  paymentMethod: {
    type: String,
    enum: ['stripe', 'paypal', 'cashapp', 'venmo', 'zelle', 'apple_pay', 'google_pay', 'cash'],
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'pending',
  },
  orderStatus: {
    type: String,
    enum: ['pending', 'confirmed', 'preparing', 'ready', 'picked_up', 'delivered', 'cancelled'],
    default: 'pending',
  },
  timeline: [{
    status: String,
    timestamp: Date,
    note: String,
  }],
  receipt: String, // URL to PDF receipt
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
