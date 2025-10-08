const Razorpay = require('razorpay');
const crypto = require('crypto');

const instance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

function createOrder({ amount, currency='INR', receipt }) {
  return instance.orders.create({ amount, currency, receipt, payment_capture: 1 });
}

function verifyWebhook(body, signature) {
  const secret = process.env.RAZORPAY_KEY_SECRET || '';
  const expected = crypto.createHmac('sha256', secret).update(body).digest('hex');
  return expected === signature;
}

module.exports = { createOrder, verifyWebhook, instance };
