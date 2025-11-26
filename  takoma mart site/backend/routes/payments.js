const express = require('express');
const router = express.Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// Process Stripe payment
router.post('/stripe', async (req, res) => {
  try {
    const { amount, token, orderId } = req.body;

    const charge = await stripe.charges.create({
      amount: amount * 100,
      currency: 'usd',
      source: token,
      description: `Order ${orderId}`,
    });

    res.json({ success: true, transactionId: charge.id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Process PayPal payment
router.post('/paypal', async (req, res) => {
  try {
    const { orderId, amount } = req.body;
    // PayPal payment implementation
    res.json({ success: true, message: 'PayPal payment initiated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
