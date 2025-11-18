const express = require('express');
const router = express.Router();
const {
  createOrder,
  verifyPayment,
} = require('../controllers/paymentController');

const { verifyToken } = require('../middleware/authMiddleware');

// @route   POST /api/payment/order
// @desc    Create Razorpay order
router.post('/order', verifyToken, createOrder);

// @route   POST /api/payment/verify
// @desc    Verify Razorpay payment
router.post('/verify', verifyToken, verifyPayment);

module.exports = router;

