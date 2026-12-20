const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const session = require('express-session');
const path = require('path');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

/* -------------------------------------
   ✅ MongoDB Connection
-------------------------------------- */
mongoose.connect(
  process.env.MONGODB_URI ||
  'mongodb+srv://umatiyaaziz2004_db_user:lkCvLsRTypDho7Wx@siramik.k3vxnao.mongodb.net/'
)
  .then(() => {
    console.log('✅ MongoDB connected');
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
  });

/* -------------------------------------
   ✅ CORS FIX (support Vite + React)
-------------------------------------- */
app.use(
  cors({
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  })
);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

/* -------------------------------------
   ✅ Session Management
-------------------------------------- */
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'siramik-welding-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24,
      httpOnly: true,
      secure: false,
    },
  })
);

/* -------------------------------------
   ✅ Mongoose Models
-------------------------------------- */
const User = mongoose.model(
  'User',
  new mongoose.Schema({
    mobile: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  })
);

const Invoice = mongoose.model(
  'Invoice',
  new mongoose.Schema({
    number: { type: String, required: true },
    date: { type: String, required: true },
    name: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    nameNumber: { type: String },
    nameDate: { type: String },
    items: [
      {
        description: String,
        rate: Number,
        amount: Number,
      },
    ],
    total: { type: Number, required: true },
    amountPaid: { type: Number, default: 0 },
    payments: [
      {
        date: String,
        amount: Number,
        method: String,
      },
    ],
    amountInWords: String,
    numberValue: String,
    user_id: { type: String, required: true },
    created_at: { type: Date, default: Date.now },
    updated_at: Date,
  })
);

/* -------------------------------------
   Helper: Generate Invoice Number
-------------------------------------- */
async function generateInvoiceNumber(user_id) {
  const last = await Invoice.findOne({ user_id }).sort({ number: -1 });

  if (last && last.number.startsWith('G2FEE')) {
    const n = parseInt(last.number.replace('G2FEE', '')) + 1;
    return `G2FEE${String(n).padStart(3, '0')}`;
  }

  return 'G2FEE001';
}

/* -------------------------------------
   Auth Middleware
-------------------------------------- */
const isAuthenticated = (req, res, next) => {
  if (req.session.user_id) return next();
  return res.status(401).json({ error: 'Unauthorized' });
};

/* -------------------------------------
   🔐 Auth Routes
-------------------------------------- */

// Register
app.post('/api/register', async (req, res) => {
  try {
    const { mobile, password } = req.body;

    if (!mobile || !password)
      return res.status(400).json({ error: 'Required fields missing' });

    if (mobile.length !== 10)
      return res.status(400).json({ error: 'Mobile must be 10 digits' });

    const exists = await User.findOne({ mobile });

    if (exists)
      return res.status(400).json({ error: 'Mobile already registered' });

    const hashed = await bcrypt.hash(password, 10);

    await new User({ mobile, password: hashed }).save();

    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  try {
    const { mobile, password } = req.body;

    const user = await User.findOne({ mobile });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    req.session.user_id = user.mobile;

    res.json({ message: 'Login successful' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Logout
app.post('/api/logout', (req, res) => {
  req.session.destroy(() => res.json({ message: 'Logout successful' }));
});

// Check Auth
app.get('/api/auth', (req, res) => {
  res.json({ authenticated: !!req.session.user_id });
});

/* -------------------------------------
   📄 Invoice Routes
-------------------------------------- */

// Get invoice number
app.get('/api/invoice-number', isAuthenticated, async (req, res) => {
  const number = await generateInvoiceNumber(req.session.user_id);
  res.json({ number });
});

// All invoices
app.get('/api/invoices', isAuthenticated, async (req, res) => {
  const data = await Invoice.find({ user_id: req.session.user_id }).sort({
    created_at: -1,
  });
  res.json(data);
});

// Get invoice by ID
app.get('/api/invoices/:id', isAuthenticated, async (req, res) => {
  const invoice = await Invoice.findOne({
    _id: req.params.id,
    user_id: req.session.user_id,
  });
  if (!invoice) return res.status(404).json({ error: 'Not found' });
  res.json(invoice);
});

// Create invoice
app.post('/api/invoices', isAuthenticated, async (req, res) => {
  const invoice = new Invoice({
    ...req.body,
    user_id: req.session.user_id,
    created_at: new Date(),
  });
  await invoice.save();
  res.status(201).json({ message: 'Invoice saved', id: invoice._id });
});

// Update invoice
app.put('/api/invoices/:id', isAuthenticated, async (req, res) => {
  const invoice = await Invoice.findOneAndUpdate(
    { _id: req.params.id, user_id: req.session.user_id },
    { ...req.body, updated_at: new Date() },
    { new: true }
  );
  if (!invoice) return res.status(404).json({ error: 'Not found' });
  res.json({ message: 'Invoice updated' });
});

// Delete invoice
app.delete('/api/invoices/:id', isAuthenticated, async (req, res) => {
  const invoice = await Invoice.findOneAndDelete({
    _id: req.params.id,
    user_id: req.session.user_id,
  });
  if (!invoice) return res.status(404).json({ error: 'Not found' });
  res.json({ message: 'Invoice deleted' });
});

/* -------------------------------------
   Health Check
-------------------------------------- */
app.get('/api/health', (req, res) =>
  res.json({ status: 'OK', time: new Date().toISOString() })
);

/* -------------------------------------
  Server Start
-------------------------------------- */
app.listen(PORT, () => {
  console.log(`🚀 Backend running at http://localhost:${PORT}`);
  console.log(`🔗 API Base: http://localhost:${PORT}/api`);
});
