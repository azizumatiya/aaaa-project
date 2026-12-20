// Updated server.js - Fixed duplicate key error in migration
const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const mongoose = require('mongoose');

const app = express();
const PORT = 5000;

// MongoDB connection string - FIXED: Use lowercase to match existing DB
const MONGODB_URI = 'mongodb://127.0.0.1:27017/servicecategories';

// Category Schema
const categorySchema = new mongoose.Schema({
  id: { type: String, unique: true }, // For backward compatibility
  name: { type: String, required: true, unique: true },
  icon: { type: String, required: true },
  description: { type: String, required: true },
  providerCount: { type: Number, required: true, min: 0 },
  averagePrice: { type: String, required: true }
}, { timestamps: true });

const Category = mongoose.model('Category', categorySchema);

// Connect to MongoDB
async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
}

// Migration: Insert default categories if collection is empty
async function migrateDefaultData() {
  try {
    const count = await Category.countDocuments();
    console.log(`ℹ️ Found ${count} categories in DB.`);
    if (count === 0) {
      const defaultCategories = [
        {
          id: uuidv4(), // FIXED: Generate unique id for each
          name: 'Home Cleaning',
          icon: 'HomeIcon',
          description: 'Professional house cleaning services',
          providerCount: 1250,
          averagePrice: '$80-150'
        },
        {
          id: uuidv4(), // FIXED: Generate unique id for each
          name: 'Plumbing',
          icon: 'WrenchScrewdriverIcon',
          description: 'Licensed plumbers for repairs & installations',
          providerCount: 890,
          averagePrice: '$120-200'
        },
        {
          id: uuidv4(), // FIXED: Generate unique id for each
          name: 'Electrical',
          icon: 'BoltIcon',
          description: 'Certified electricians for all electrical needs',
          providerCount: 675,
          averagePrice: '$100-180'
        },
        {
          id: uuidv4(), // FIXED: Generate unique id for each
          name: 'HVAC Services',
          icon: 'FireIcon',
          description: 'Heating, cooling & ventilation experts',
          providerCount: 520,
          averagePrice: '$150-300'
        },
        {
          id: uuidv4(), // FIXED: Generate unique id for each
          name: 'Landscaping',
          icon: 'SunIcon',
          description: 'Garden design & maintenance professionals',
          providerCount: 980,
          averagePrice: '$90-250'
        },
        {
          id: uuidv4(), // FIXED: Generate unique id for each
          name: 'Handyman',
          icon: 'CogIcon',
          description: 'General repairs & maintenance services',
          providerCount: 1450,
          averagePrice: '$60-120'
        },
        {
          id: uuidv4(), // FIXED: Generate unique id for each
          name: 'Pest Control',
          icon: 'BugAntIcon',
          description: 'Professional pest elimination services',
          providerCount: 340,
          averagePrice: '$100-200'
        },
        {
          id: uuidv4(), // FIXED: Generate unique id for each
          name: 'Moving Services',
          icon: 'TruckIcon',
          description: 'Reliable moving & packing professionals',
          providerCount: 420,
          averagePrice: '$200-500'
        }
      ];

      await Category.insertMany(defaultCategories);
      console.log('✅ Default categories migrated to MongoDB!');
    } else {
      console.log('ℹ️ Categories already exist in MongoDB. Skipping migration.');
    }
  } catch (error) {
    console.error('❌ Migration error:', error.message);
    // Don't exit on migration error - continue running server
  }
}

// Middleware
app.use(cors());
app.use(express.json());

// Connect DB on startup
connectDB();

// Run migration after connection
const startMigration = async () => {
  await new Promise(resolve => setTimeout(resolve, 2000)); // Increased delay for stable connection
  await migrateDefaultData();
};
startMigration();

// GET /api/categories - Fetch all categories from MongoDB
app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Category.find({}, { id: 1, name: 1, icon: 1, description: 1, providerCount: 1, averagePrice: 1 });
    // Add id if not present (for compatibility) - Now less likely needed
    const formatted = categories.map(cat => ({ ...cat._doc, id: cat._doc.id || uuidv4() }));
    res.json(formatted);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/categories - Add a new category to MongoDB
app.post('/api/categories', async (req, res) => {
  try {
    const { name, icon, description, providerCount, averagePrice } = req.body;

    // Basic validation
    if (!name || !icon || !description || providerCount === undefined || !averagePrice) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (providerCount < 0) {
      return res.status(400).json({ error: 'Provider count must be non-negative' });
    }

    // Check if category name already exists (case-insensitive)
    const exists = await Category.findOne({ name: { $regex: new RegExp(`^${name}$`, 'i') } });
    if (exists) {
      return res.status(409).json({ error: 'Category with this name already exists' });
    }

    const newCategory = new Category({
      id: uuidv4(),
      name,
      icon,
      description,
      providerCount: parseInt(providerCount),
      averagePrice
    });

    await newCategory.save();
    const result = { ...newCategory._doc, id: newCategory._doc.id };
    res.status(201).json(result);
  } catch (error) {
    console.error('Error adding category:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check endpoint (optional, for testing)
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', db: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://127.0.0.1:${PORT}`);
});