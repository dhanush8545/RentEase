const express = require("express");
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  createPaymentOrder,
  verifyPayment
} = require("../controllers/orderController");

const protect = require("../middleware/authMiddleware");
const { admin } = require("../middleware/authMiddleware");

// CUSTOMER ROUTES
router.post("/", protect, createOrder);
router.post("/create-payment", protect, createPaymentOrder);
router.post("/verify-payment", protect, verifyPayment);

router.get("/my-orders", protect, getMyOrders);

// ADMIN ROUTES
router.get("/all", protect, admin, getAllOrders);
router.put("/:id/status", protect, admin, updateOrderStatus);

module.exports = router;