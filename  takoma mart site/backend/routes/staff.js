const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// Get pending orders
router.get('/orders/pending', async (req, res) => {
  try {
    const orders = await Order.find({ orderStatus: { $in: ['pending', 'confirmed'] } });
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update order status
router.put('/orders/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus: status },
      { new: true }
    );
    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Print receipt
router.get('/orders/:id/receipt', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json({ success: true, receipt: order.receipt });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
