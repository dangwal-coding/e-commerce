const express = require('express');
require('dotenv').config();
const router = express.Router();

// Razorpay integration disabled. This endpoint simulates order creation for
// frontend compatibility. It returns a placeholder order object.
router.post('/order', async (req, res) => {
  try {
    const { amount } = req.body;
    if (!amount || isNaN(amount)) return res.status(400).json({ error: 'Valid amount is required' });

    // Simulated order object similar to Razorpay's minimal fields
    const order = {
      id: `sim_order_${Date.now()}`,
      amount: Math.round(amount * 100),
      currency: 'INR',
      receipt: `receipt_order_${Date.now()}`,
    };

    console.log('[paymentRoutes] Simulated order created:', order);
    return res.status(200).json(order);
  } catch (err) {
    console.error('[paymentRoutes] Error creating simulated order:', err);
    return res.status(500).json({ error: 'Failed to create order' });
  }
});

module.exports = router;
