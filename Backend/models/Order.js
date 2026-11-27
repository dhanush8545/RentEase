const mongoose = require("mongoose");

// Order Schema
const orderSchema = new mongoose.Schema(
  {
    // User who placed the order
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    // Customer delivery information
    fullName: {
      type: String,
      required: true
    },

    mobile: {
      type: String,
      required: true
    },

    address: {
      type: String,
      required: true
    },

    city: {
      type: String,
      required: true
    },

    pincode: {
      type: String,
      required: true
    },

    // Rental duration
    duration: {
      type: Number,
      required: true
    },

    // Ordered products
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true
        },

        name: {
          type: String,
          required: true
        },

        price: {
          type: Number,
          required: true
        },

        deposit: {
          type: Number,
          required: true
        },

        image: {
          type: String,
          required: true
        },

        quantity: {
          type: Number,
          required: true
        }
      }
    ],

    // Payment calculations
    totalPrice: {
      type: Number,
      required: true
    },

    totalDeposit: {
      type: Number,
      required: true
    },

    rentalTotal: {
      type: Number,
      required: true
    },

    totalPayable: {
      type: Number,
      required: true
    },

    // Payment information
    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed"],
      default: "Pending"
    },

    paymentMethod: {
      type: String,
      default: "Razorpay"
    },

    razorpayOrderId: {
      type: String,
      default: null
    },

    razorpayPaymentId: {
      type: String,
      default: null
    },

    razorpaySignature: {
      type: String,
      default: null
    },

    // Order status
    status: {
      type: String,
      default: "Pending"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Order", orderSchema);