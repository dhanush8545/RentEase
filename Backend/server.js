const express = require("express");
const dotenv = require("dotenv");
const path = require("path"); 
const cors = require("cors");

dotenv.config({
  path: path.join(__dirname, ".env")
});

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());

// Connect MongoDB
connectDB();

// Test route
app.get("/", (req, res) => {
  res.send("Welcome to RentEase Backend Server!");
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);

// Start Server
app.listen(PORT, () => {
  console.log(`RentEase server is running on port ${PORT}`);
});