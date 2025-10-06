const express = require('express');
const router = express.Router();

// Email sending disabled. This endpoint will log the order details and
// return success so the rest of the order flow works without a mail setup.
router.post('/order-confirmation', async (req, res) => {
  const payload = req.body;
  console.log('[emailRoutes] order-confirmation called (email disabled). Payload:', JSON.stringify(payload));

  // Optionally persist to logs or a DB if needed. For now, just respond success.
  return res.status(200).json({ message: 'Email sending disabled on this build. Order confirmation simulated.' });
});

module.exports = router;
