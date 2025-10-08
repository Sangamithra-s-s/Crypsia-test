require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const multer = require('multer');
const upload = multer();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { initContract, formatBytes32 } = require('./contract');
const web3 = require('./web3storage');
const razorpay = require('./razorpay');
const app = express();
app.use(cors());
app.use(bodyParser.json());

// Health
app.get('/health', (req, res) => res.json({ ok: true }));

// Register user (simple)
app.post('/api/users', async (req, res) => {
  const { name, email, role, wallet } = req.body;
  try {
    const user = await prisma.user.create({ data: { name, email, role, wallet }});
    res.json({ ok: true, user });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Farmer registers a batch (uploads docs to web3.storage, calls contract)
app.post('/api/batches/register', upload.single('certificate'), async (req, res) => {
  try {
    const { batchId, product, quantity, price, farmerId } = req.body;
    const farmer = await prisma.user.findUnique({ where: { id: Number(farmerId) }});
    if (!farmer) return res.status(400).json({ ok: false, error: 'farmer not found' });
    // upload file to web3.storage (if present)
    let cid = '';
    if (req.file) {
      cid = await web3.uploadFile(req.file);
    } else {
      cid = 'ipfs://mock-' + batchId;
    }
    const contract = initContract();
    const tx = await contract.registerBatch(formatBytes32(batchId), product, cid, Number(quantity), Number(price));
    const rc = await tx.wait();
    const batch = await prisma.batch.create({
      data: {
        batchId,
        product,
        ipfsCid: cid,
        quantity: Number(quantity),
        price: Number(price),
        state: 'Registered',
        farmerId: Number(farmerId),
        txHash: rc.transactionHash
      }
    });
    res.json({ ok: true, batch });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

// List batches
app.get('/api/batches', async (req, res) => {
  const batches = await prisma.batch.findMany();
  res.json({ ok: true, batches });
});

// Create Razorpay order (distributor checkout) - amount in INR paise
app.post('/api/checkout/create-order', async (req, res) => {
  const { batchId, amount, distributorId } = req.body;
  try {
    const order = await razorpay.createOrder({ amount: Number(amount), currency: 'INR', receipt: batchId, payment_capture: 1 });
    // store minimal mapping in memory or DB (omitted for brevity)
    res.json({ ok: true, order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Razorpay webhook endpoint (verify signature, then call contract.recordPurchase)
app.post('/api/webhook/razorpay', bodyParser.raw({ type: '*/*' }), async (req, res) => {
  try {
    const sig = req.headers['x-razorpay-signature'];
    const body = req.body;
    const verified = razorpay.verifyWebhook(body, sig);
    if (!verified) {
      console.warn('Webhook signature invalid');
      return res.status(400).end();
    }
    const payload = JSON.parse(body.toString());
    // We expect payload.payload.payment.entity.notes.receipt or similar to have batchId
    const payment = payload.payload.payment.entity;
    const receipt = payment.description || (payment.notes && payment.notes.receipt) || '';
    const batchId = receipt;
    const paymentId = payment.id;
    // call contract.recordPurchase with paymentProofHash = paymentId
    const contract = initContract();
    const tx = await contract.recordPurchase(formatBytes32(batchId), paymentId);
    await tx.wait();
    // update DB
    await prisma.batch.updateMany({ where: { batchId }, data: { state: 'Purchased' }});
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).end();
  }
});

// Regulator verifies batch
app.post('/api/batches/verify', async (req, res) => {
  try {
    const { batchId, regulatorId } = req.body;
    const tx = await initContract().verifyBatch(formatBytes32(batchId));
    const rc = await tx.wait();
    await prisma.batch.updateMany({ where: { batchId }, data: { state: 'Verified' }});
    res.json({ ok: true, txHash: rc.transactionHash });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log('Backend listening on', PORT));
