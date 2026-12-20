// server.js (clean + fixed + stable)

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = 5000;

// ------------------ DB CONFIG --------------------
const MONGODB_URI = "mongodb://127.0.0.1:27017/servicecategories";

// Mongoose Schema
const categorySchema = new mongoose.Schema(
  {
    id: { type: String, unique: true, default: uuidv4 },
    name: { type: String, required: true, unique: true },
    icon: { type: String, required: true },
    description: { type: String, required: true },
    providerCount: { type: Number, required: true },
    averagePrice: { type: String, required: true }
  },
  { timestamps: true }
);

const Category = mongoose.model("Category", categorySchema);

// ------------------ DB CONNECTION --------------------
async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
}
connectDB();

// ------------------ MIGRATION --------------------
async function seedCategories() {
  try {
    const count = await Category.countDocuments();
    if (count > 0) {
      console.log("ℹ️ Categories already exist — skipping migration.");
      return;
    }

    console.log("⚙️ Migrating default categories...");

    const defaultCategories = [
      {
        id: uuidv4(),
        name: "Home Cleaning",
        icon: "HomeIcon",
        description: "Professional house cleaning services",
        providerCount: 1250,
        averagePrice: "$80-150"
      },
      {
        id: uuidv4(),
        name: "Plumbing",
        icon: "WrenchScrewdriverIcon",
        description: "Licensed plumbers for repairs & installations",
        providerCount: 890,
        averagePrice: "$120-200"
      },
      {
        id: uuidv4(),
        name: "Electrical",
        icon: "BoltIcon",
        description: "Certified electricians for electrical services",
        providerCount: 675,
        averagePrice: "$100-180"
      }
    ];

    await Category.insertMany(defaultCategories);
    console.log("✅ Default categories added successfully!");

  } catch (error) {
    console.error("❌ Migration error:", error.message);
  }
}

// Delay ensures MongoDB is fully ready
setTimeout(seedCategories, 1500);

// ------------------ MIDDLEWARE --------------------
app.use(cors());
app.use(express.json());

// ------------------ ROUTES --------------------

// GET all categories
app.get("/api/categories", async (req, res) => {
  try {
    const categories = await Category.find({}, "-_id"); // remove _id
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: "Failed to load categories" });
  }
});

// ADD new category
app.post("/api/categories", async (req, res) => {
  try {
    const { name, icon, description, providerCount, averagePrice } = req.body;

    if (!name || !icon || !description || providerCount == null || !averagePrice) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const exists = await Category.findOne({ name: new RegExp(`^${name}$`, "i") });
    if (exists) {
      return res.status(409).json({ error: "This category already exists" });
    }

    const category = new Category({
      id: uuidv4(),
      name,
      icon,
      description,
      providerCount,
      averagePrice
    });

    await category.save();
    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ error: "Failed to add category" });
  }
});

// Server start
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://127.0.0.1:${PORT}`)
);
