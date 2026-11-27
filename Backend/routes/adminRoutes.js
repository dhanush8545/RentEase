const express = require("express");

const router = express.Router();

const {
  getDashboardStats,
  getAllCustomers
} = require("../controllers/adminController");

const protect = require("../middleware/authMiddleware");
const { admin } = require("../middleware/authMiddleware");

// ADMIN DASHBOARD STATISTICS
router.get("/stats", protect, admin, getDashboardStats);

// GET ALL CUSTOMERS
router.get("/customers", protect, admin, getAllCustomers);

module.exports = router;