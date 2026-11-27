const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");

// GET ADMIN DASHBOARD STATISTICS
const getDashboardStats = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalCustomers = await User.countDocuments({
      role: "user"
    });

    res.status(200).json({
      success: true,
      stats: {
        totalProducts,
        totalOrders,
        totalCustomers
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard statistics.",
      error: error.message
    });
  }
};

// GET ALL CUSTOMERS
const getAllCustomers = async (req, res) => {
  try {
    const customers = await User.find({ role: "user" })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: customers.length,
      customers
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch customers.",
      error: error.message
    });
  }
};

module.exports = {
  getDashboardStats,
  getAllCustomers
};