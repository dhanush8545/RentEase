import React from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CheckCircle } from "lucide-react";

function OrderConfirmation() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <>
        <Navbar />
        <section className="confirmation-page">
          <h2>No order details found!</h2>
          <Link to="/products">Explore Products</Link>
        </section>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="confirmation-page">
        <div className="confirmation-card">
          <CheckCircle size={70} color="green" />

          <h1>Order Confirmed!</h1>

          <p>
            Thank you for choosing RentEase.
            Your rental order has been successfully placed.
          </p>

          <h3>Order ID: {order.orderId || order._id}</h3>

          <hr />

          <h2>Delivery Information</h2>
          <p>Name: {order.fullName}</p>
          <p>Mobile: {order.mobile}</p>
          <p>Address: {order.address}</p>
          <p>City: {order.city}</p>
          <p>PIN Code: {order.pincode}</p>

          <hr />

          <h2>Order Details</h2>

          {order.items.map((item, index) => (
            <div
              className="confirmation-product"
              key={item._id || item.productId || index}
            >
              <p>{item.name} × {item.quantity}</p>
              <strong>₹{item.price * item.quantity}</strong>
            </div>
          ))}

          <p>Rental Duration: {order.duration} Months</p>
          <p>Total Rental: ₹{order.rentalTotal}</p>
          <p>Security Deposit: ₹{order.totalDeposit}</p>

          <h2>Total Payable: ₹{order.totalPayable}</h2>

          <hr />

          <h2>Payment Information</h2>

          <p>
            Payment Status:{" "}
            <strong
              style={{
                color:
                  order.paymentStatus === "Paid" ? "green" : "orange"
              }}
            >
              {order.paymentStatus || "Pending"}
            </strong>
          </p>

          <p>Payment Method: {order.paymentMethod || "Razorpay"}</p>

          <p>
            Order Status:{" "}
            <strong>{order.status || "Pending"}</strong>
          </p>

          <Link to="/products" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default OrderConfirmation;