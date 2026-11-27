import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import API from "../services/api";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await API.get("/orders/my-orders", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        setOrders(response.data.orders);
      } catch (error) {
        console.log("Fetch Orders Error:", error);

        setError(
          error.response?.data?.message ||
          "Unable to fetch your orders."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <>
      <Navbar />

      <section className="my-orders-page">

        <h1>My Orders</h1>
        <p>View your rental order history.</p>

        {loading ? (
          <h3>Loading your orders...</h3>
        ) : error ? (
          <h3>{error}</h3>
        ) : orders.length === 0 ? (
          <div>
            <h2>No orders found!</h2>
            <p>You haven't placed any rental orders yet.</p>
          </div>
        ) : (

          <div className="orders-container">

            {orders.map((order) => (

              <div className="order-card" key={order._id}>

                <h2>Order Details</h2>

                <p>
                  <strong>Order ID:</strong> {order._id}
                </p>

                <p>
                  <strong>Order Date:</strong>{" "}
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>

                <p>
                  <strong>Order Status:</strong>{" "}
                  {order.status || "Pending"}
                </p>

                <hr />

                <h3>Products</h3>

                {order.items.map((item, index) => (
                  <div
                    className="order-product"
                    key={item._id || item.productId || index}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      width="80"
                    />

                    <div>
                      <p>{item.name}</p>
                      <p>Quantity: {item.quantity}</p>
                      <p>Monthly Rental: ₹{item.price}</p>
                    </div>
                  </div>
                ))}

                <hr />

                <p>
                  <strong>Rental Duration:</strong>{" "}
                  {order.duration} Months
                </p>

                <p>
                  <strong>Total Rental:</strong> ₹{order.rentalTotal}
                </p>

                <p>
                  <strong>Security Deposit:</strong> ₹{order.totalDeposit}
                </p>

                <h3>
                  Total Payable: ₹{order.totalPayable}
                </h3>

                <hr />

                <h3>Payment Information</h3>

                <p>
                  <strong>Payment Status:</strong>{" "}
                  <span
                    style={{
                      color:
                        order.paymentStatus === "Paid"
                          ? "green"
                          : "orange",
                      fontWeight: "bold"
                    }}
                  >
                    {order.paymentStatus || "Pending"}
                  </span>
                </p>

                <p>
                  <strong>Payment Method:</strong>{" "}
                  {order.paymentMethod || "Razorpay"}
                </p>

              </div>

            ))}

          </div>
        )}

      </section>

      <Footer />
    </>
  );
}

export default MyOrders;