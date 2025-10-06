const express = require('express');
const User = require('../models/User');
const router = express.Router();

// NOTE: Email sending has been disabled. These endpoints are kept as no-ops
// to avoid breaking clients that call them. They will return success or
// perform lightweight checks without attempting to send email.

// Send OTP (no email will be sent) - for compatibility only
router.post('/send-email-otp', async (req, res) => {
  const { email } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: 'Email already exists' });

    // Generate OTP but don't send it. Return success so frontend can proceed
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    console.log('[emailOtpRoutes] OTP generated (not sent):', { email, otp });

    // Send the otp back in response for development convenience (optional).
    // Consumers should not rely on this in production.
    return res.status(200).json({ message: 'OTP generation simulated', otp });
  } catch (err) {
    console.error('[emailOtpRoutes] Error in send-email-otp', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Verify OTP (compatibility) - accepts the otp sent in previous response
router.post('/verify-email-otp', (req, res) => {
  // Since we do not persist OTPs, accept any 6-digit numeric OTP for compatibility
  const { otp } = req.body;
  if (!otp || !/^\d{4,6}$/.test(String(otp))) {
    return res.status(400).json({ verified: false, message: 'Invalid OTP format' });
  }
  console.log('[emailOtpRoutes] OTP verification requested (simulated):', otp);
  return res.status(200).json({ verified: true });
});

module.exports = router;
