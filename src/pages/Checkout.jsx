import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  MapPin,
  User,
  Phone,
  CalendarDays,
  ShoppingBag
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CartContext } from "../components/CartContext";
import API from "../services/api";

// Load Razorpay checkout script
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");

    script.src = "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
};

function Checkout() {
  const { cartItems, clearCart } = useContext(CartContext);

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    address: "",
    city: "",
    pincode: "",
    duration: "1"
  });

  // Calculate monthly rental price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Calculate security deposit
  const totalDeposit = cartItems.reduce(
    (total, item) => total + item.deposit * item.quantity,
    0
  );

  // Calculate rental amount
  const rentalTotal = totalPrice * Number(formData.duration);

  // Calculate total payable amount
  const totalPayable = rentalTotal + totalDeposit;

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle checkout submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login before placing an order.");
        navigate("/login");
        return;
      }

      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      // STEP 1: Create RentEase order
      const orderData = {
        ...formData,
        duration: Number(formData.duration),
        items: cartItems,
        totalPrice,
        totalDeposit,
        rentalTotal,
        totalPayable
      };

      const orderResponse = await API.post(
        "/orders",
        orderData,
        config
      );

      const rentEaseOrder = orderResponse.data.order;

      // STEP 2: Create Razorpay payment order
      const paymentResponse = await API.post(
        "/orders/create-payment",
        {
          orderId: rentEaseOrder._id
        },
        config
      );

      const razorpayOrder = paymentResponse.data.razorpayOrder;
      const razorpayKey = paymentResponse.data.key;

      // STEP 3: Load Razorpay checkout
      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded) {
        alert("Unable to load Razorpay. Please check your internet connection.");
        return;
      }

      // STEP 4: Configure Razorpay payment
      const options = {
        key: razorpayKey,

        amount: razorpayOrder.amount,

        currency: razorpayOrder.currency,

        name: "RentEase",

        description: "Furniture and Appliance Rental",

        order_id: razorpayOrder.id,

        prefill: {
          name: formData.fullName,
          contact: formData.mobile
        },

        theme: {
          color: "#2563eb"
        },

        // STEP 5: Verify payment after success
        handler: async function (response) {
          try {
            const verifyResponse = await API.post(
              "/orders/verify-payment",
              {
                orderId: rentEaseOrder._id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature
              },
              config
            );

            if (verifyResponse.data.success) {
              // Clear cart only after successful verification
              clearCart();

              // Navigate to order confirmation
              navigate("/order-confirmation", {
                state: {
                  order: {
                    ...verifyResponse.data.order,
                    orderId: verifyResponse.data.order._id
                  }
                }
              });
            }

          } catch (error) {
            console.error("Payment Verification Error:", error);

            alert(
              error.response?.data?.message ||
              "Payment verification failed. Please contact support."
            );
          }
        },

        // Handle payment failure
        modal: {
          ondismiss: function () {
            console.log("Razorpay checkout closed.");
          }
        }
      };

      // STEP 6: Open Razorpay checkout
      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        console.error("Payment Failed:", response.error);

        alert(
          response.error.description ||
          "Payment failed. Please try again."
        );
      });

      razorpay.open();

    } catch (error) {
      console.error("Checkout Error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to process your order. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className="checkout-page">

        <div className="checkout-heading">
          <p>ALMOST THERE!</p>
          <h1>Complete Your Rental</h1>
          <span>
            Provide your delivery details and confirm your order.
          </span>
        </div>

        {cartItems.length === 0 ? (

          <div className="empty-cart">
            <ShoppingBag size={50} />

            <h2>Your Cart is Empty!</h2>

            <p>
              Please add some products before proceeding to checkout.
            </p>

            <Link to="/products" className="checkout-btn">
              Explore Products
            </Link>
          </div>

        ) : (

          <div className="checkout-container">

            {/* DELIVERY FORM */}
            <form
              className="checkout-form"
              onSubmit={handleSubmit}
            >

              <div className="checkout-section-heading">
                <MapPin size={22} />
                <div>
                  <h2>Delivery Information</h2>
                  <p>Where should we deliver your products?</p>
                </div>
              </div>

              <div className="checkout-input-group">

                <label>
                  <User size={16} />
                  Full Name
                </label>

                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="checkout-input-group">

                <label>
                  <Phone size={16} />
                  Mobile Number
                </label>

                <input
                  type="tel"
                  name="mobile"
                  placeholder="Enter 10-digit mobile number"
                  value={formData.mobile}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  maxLength="10"
                  title="Enter a valid 10-digit mobile number"
                  required
                />

              </div>

              <div className="checkout-input-group">

                <label>
                  <MapPin size={16} />
                  Delivery Address
                </label>

                <textarea
                  name="address"
                  placeholder="House number, street, landmark..."
                  value={formData.address}
                  onChange={handleChange}
                  rows="4"
                  required
                />

              </div>

              <div className="checkout-two-columns">

                <div className="checkout-input-group">

                  <label>City</label>

                  <input
                    type="text"
                    name="city"
                    placeholder="Enter city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="checkout-input-group">

                  <label>PIN Code</label>

                  <input
                    type="text"
                    name="pincode"
                    placeholder="6-digit PIN code"
                    value={formData.pincode}
                    onChange={handleChange}
                    pattern="[0-9]{6}"
                    maxLength="6"
                    title="Enter a valid 6-digit PIN code"
                    required
                  />

                </div>

              </div>

              <div className="checkout-input-group">

                <label>
                  <CalendarDays size={16} />
                  Rental Duration
                </label>

                <select
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                >
                  <option value="1">1 Month</option>
                  <option value="3">3 Months</option>
                  <option value="6">6 Months</option>
                  <option value="12">12 Months</option>
                </select>

              </div>

              <button
                type="submit"
                className="checkout-submit-btn"
                disabled={loading}
              >
                {loading ? "Processing Payment..." : "Proceed to Payment →"}
              </button>

              <p className="checkout-secure-note">
                Secure payment powered by Razorpay.
              </p>

            </form>

            {/* ORDER SUMMARY */}
            <div className="checkout-summary">

              <h2>Order Summary</h2>

              <p className="checkout-summary-subtitle">
                Your selected rental products
              </p>

              {cartItems.map((item) => (
                <div
                  className="checkout-product"
                  key={item._id || item.id}
                >

                  <div className="checkout-product-info">

                    <h4>{item.name}</h4>

                    <span>
                      Quantity: {item.quantity}
                    </span>

                  </div>

                  <strong>
                    ₹{item.price * item.quantity}
                  </strong>

                </div>
              ))}

              <hr />

              <div className="checkout-price-row">
                <span>Monthly Rental</span>
                <strong>₹{totalPrice}</strong>
              </div>

              <div className="checkout-price-row">
                <span>Rental Duration</span>
                <strong>{formData.duration} Months</strong>
              </div>

              <div className="checkout-price-row">
                <span>Total Rental</span>
                <strong>₹{rentalTotal}</strong>
              </div>

              <div className="checkout-price-row">
                <span>Security Deposit</span>
                <strong>₹{totalDeposit}</strong>
              </div>

              <hr />

              <div className="checkout-total">
                <span>Total Payable</span>
                <h3>₹{totalPayable}</h3>
              </div>

              <p className="checkout-summary-note">
                Total includes rental charges for the selected duration
                and the security deposit.
              </p>

            </div>

          </div>
        )}

      </section>

      <Footer />
    </>
  );
}

export default Checkout;