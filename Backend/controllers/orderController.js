const Order = require("../models/Order");
const Razorpay = require("razorpay");
const crypto = require("crypto");

// RAZORPAY CREDENTIALS
const razorpayKeyId = (process.env.RAZORPAY_KEY_ID || "").trim();
const razorpayKeySecret = (process.env.RAZORPAY_KEY_SECRET || "").trim();

if (!razorpayKeyId || !razorpayKeySecret) {
  throw new Error("Razorpay credentials are missing. Check backend/.env");
}

// INITIALIZE RAZORPAY
const razorpay = new Razorpay({
  key_id: razorpayKeyId,
  key_secret: razorpayKeySecret
});


// CREATE NEW ORDER
const createOrder = async (req, res) => {
  try {
    const {
      fullName,
      mobile,
      address,
      city,
      pincode,
      duration,
      items,
      totalPrice,
      totalDeposit,
      rentalTotal,
      totalPayable
    } = req.body;

    if (
      !fullName ||
      !mobile ||
      !address ||
      !city ||
      !pincode ||
      !duration ||
      !items ||
      items.length === 0
    ) {
      return res.status(400).json({
        message: "Please provide all required order details."
      });
    }

    const order = await Order.create({
      user: req.user._id,
      fullName,
      mobile,
      address,
      city,
      pincode,
      duration,
      items: items.map((item) => ({
        productId: item._id || item.id,
        name: item.name,
        price: item.price,
        deposit: item.deposit,
        image: item.image,
        quantity: item.quantity
      })),
      totalPrice,
      totalDeposit,
      rentalTotal,
      totalPayable
    });

    res.status(201).json({
      success: true,
      message: "Order created successfully!",
      order
    });

  } catch (error) {
    console.error("Create Order Error:", error.message);

    res.status(500).json({
      message: "Failed to create order.",
      error: error.message
    });
  }
};


// CREATE RAZORPAY PAYMENT ORDER
const createPaymentOrder = async (req, res) => {
  try {
    const { orderId } = req.body;

    if (!orderId) {
      return res.status(400).json({
        message: "Order ID is required."
      });
    }

    const order = await Order.findOne({
      _id: orderId,
      user: req.user._id
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found."
      });
    }

    if (order.paymentStatus === "Paid") {
      return res.status(400).json({
        message: "This order has already been paid."
      });
    }

    const amount = Math.round(order.totalPayable * 100);

    if (!Number.isSafeInteger(amount) || amount <= 0) {
      return res.status(400).json({
        message: "Invalid payment amount."
      });
    }

    // Create Razorpay order
    const razorpayOrder = await razorpay.orders.create({
      amount: amount,
      currency: "INR",
      receipt: order._id.toString()
    });

    order.razorpayOrderId = razorpayOrder.id;
    order.paymentStatus = "Pending";

    await order.save();

    res.status(200).json({
      success: true,
      message: "Payment order created successfully.",
      key: razorpayKeyId,
      razorpayOrder
    });

  } catch (error) {
    console.error("Razorpay Order Error:", {
      statusCode: error.statusCode,
      description: error.error?.description,
      code: error.error?.code
    });

    res.status(500).json({
      message: "Unable to create payment order.",
      error: error.error?.description || error.message
    });
  }
};


// VERIFY RAZORPAY PAYMENT
const verifyPayment = async (req, res) => {
  try {
    const {
      orderId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    if (
      !orderId ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        message: "Payment verification details are missing."
      });
    }

    const order = await Order.findOne({
      _id: orderId,
      user: req.user._id
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found."
      });
    }

    if (order.razorpayOrderId !== razorpay_order_id) {
      return res.status(400).json({
        message: "Invalid Razorpay order ID."
      });
    }

    if (order.paymentStatus === "Paid") {
      return res.status(200).json({
        success: true,
        message: "Payment already verified.",
        order
      });
    }

    // Generate expected payment signature
    const expectedSignature = crypto
      .createHmac("sha256", razorpayKeySecret)
      .update(
        razorpay_order_id + "|" + razorpay_payment_id
      )
      .digest("hex");

    // Compare signatures safely
    const expectedBuffer = Buffer.from(expectedSignature, "hex");
    const receivedBuffer = Buffer.from(razorpay_signature, "hex");

    if (
      expectedBuffer.length !== receivedBuffer.length ||
      !crypto.timingSafeEqual(expectedBuffer, receivedBuffer)
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment verification failed."
      });
    }

    // Save verified payment
    order.paymentStatus = "Paid";
    order.paymentMethod = "Razorpay";
    order.razorpayPaymentId = razorpay_payment_id;
    order.razorpaySignature = razorpay_signature;

    await order.save();

    res.status(200).json({
      success: true,
      message: "Payment verified successfully!",
      order
    });

  } catch (error) {
    console.error("Payment Verification Error:", error.message);

    res.status(500).json({
      message: "Payment verification failed.",
      error: error.message
    });
  }
};


// GET LOGGED-IN USER ORDERS
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch orders.",
      error: error.message
    });
  }
};


// ADMIN: GET ALL CUSTOMER ORDERS
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "fullName email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch all orders.",
      error: error.message
    });
  }
};


// ADMIN: UPDATE ORDER STATUS
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "Delivered",
      "Cancelled"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status."
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found."
      });
    }

    order.status = status;

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order status updated successfully!",
      order
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update order status.",
      error: error.message
    });
  }
};


// EXPORT FUNCTIONS
module.exports = {
  createOrder,
  createPaymentOrder,
  verifyPayment,
  getMyOrders,
  getAllOrders,
  updateOrderStatus
};