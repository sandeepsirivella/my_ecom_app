const Razorpay = require('razorpay');
const crypto = require('crypto');

let razorpay;

try {
  razorpay = new Razorpay({
    key_id: 'rzp_test_Resb9JEDyCrH1C',
    key_secret: 'yYtOMzUHqPT5NoCVw6dsYFF6',
  });
} catch (err) {
  console.warn('⚠️ Razorpay not initialized:', err.message);
}

const createOrder = async (req, res) => {
  if (!razorpay) {
    return res.status(503).json({ message: 'Razorpay not configured' });
  }

  try {
    const { amount, currency = 'INR' } = req.body;
    const options = {
      amount: amount * 100,
      currency,
      receipt: `receipt_${Date.now()}`,
    };
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Order creation failed', error: error.message });
  }
};

const verifyPayment = async (req, res) => {
  if (!razorpay) {
    return res.status(503).json({ message: 'Razorpay not configured' });
  }

  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', 'yYtOMzUHqPT5NoCVw6dsYFF6')
      .update(body.toString())
      .digest('hex');

    const isValid = expectedSignature === razorpay_signature;

    if (isValid) {
      res.json({ message: 'Payment verified successfully' });
    } else {
      res.status(400).json({ message: 'Payment verification failed' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Verification error', error: error.message });
  }
};

console.log('Exported handlers:', {
  createOrder: typeof createOrder,
  verifyPayment: typeof verifyPayment,
});

module.exports = { createOrder, verifyPayment };

