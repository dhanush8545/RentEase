import React, { useState, useEffect } from "react";
import API from "../services/api";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  // FETCH ALL ORDERS
  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await API.get("/orders/all", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setOrders(response.data.orders || []);

    } catch (err) {
      console.error("Fetch Orders Error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to fetch orders."
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // UPDATE ORDER STATUS
  const updateStatus = async (orderId, newStatus) => {
    try {
      setUpdatingOrderId(orderId);
      setMessage("");
      setError("");

      const token = localStorage.getItem("token");

      const response = await API.put(
        `/orders/${orderId}/status`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId
            ? {
                ...order,
                status: response.data.order?.status || newStatus
              }
            : order
        )
      );

      setMessage("Order status updated successfully!");

    } catch (err) {
      console.error("Update Status Error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to update order status."
      );

      await fetchOrders();

    } finally {
      setUpdatingOrderId(null);
    }
  };

  // STATUS CLASS
  const getStatusClass = (status) => {
    switch (status) {
      case "Confirmed":
        return "status-confirmed";

      case "Delivered":
        return "status-delivered";

      case "Cancelled":
        return "status-cancelled";

      default:
        return "status-pending";
    }
  };

  return (
    <div className="admin-orders">

      <div className="admin-orders-heading">
        <h2>Manage Customer Orders</h2>
        <p>View customer orders and manage their status.</p>
        <span>Total Orders: {orders.length}</span>
      </div>

      {message && (
        <p className="admin-success-message">{message}</p>
      )}

      {error && (
        <p className="admin-error-message">{error}</p>
      )}

      {loading ? (

        <p className="admin-loading">
          Loading customer orders...
        </p>

      ) : orders.length === 0 ? (

        <div className="admin-empty-orders">
          <h3>No Customer Orders Found</h3>
          <p>Customer orders will appear here.</p>
        </div>

      ) : (

        <div className="admin-order-list">

          {orders.map((order) => (

            <div className="admin-order-card" key={order._id}>

              {/* ORDER HEADER */}

              <div className="admin-order-header">

                <div>
                  <h3>Customer Order</h3>
                  <p>Order ID: {order._id}</p>
                </div>

                <span className={`order-status ${getStatusClass(order.status)}`}>
                  {order.status || "Pending"}
                </span>

              </div>

              <hr />

              {/* CUSTOMER DETAILS */}

              <div className="admin-order-details">

                <h4>Customer Details</h4>

                <p><strong>Name:</strong> {order.fullName}</p>

                <p>
                  <strong>Email:</strong>{" "}
                  {order.user?.email || "Not available"}
                </p>

                <p><strong>Mobile:</strong> {order.mobile}</p>

                <p>
                  <strong>Address:</strong>{" "}
                  {order.address}, {order.city} - {order.pincode}
                </p>

                <p>
                  <strong>Order Date:</strong>{" "}
                  {new Date(order.createdAt).toLocaleDateString("en-IN")}
                </p>

                <p>
                  <strong>Rental Duration:</strong>{" "}
                  {order.duration} Months
                </p>

              </div>

              <hr />

              {/* ORDERED PRODUCTS */}

              <div className="admin-ordered-products">

                <h4>Ordered Products</h4>

                {order.items.map((item, index) => (

                  <div
                    className="admin-ordered-product"
                    key={item._id || item.productId || index}
                  >

                    {item.image && (
                      <img src={item.image} alt={item.name} />
                    )}

                    <div>
                      <h5>{item.name}</h5>
                      <p>Quantity: {item.quantity}</p>
                      <p>Monthly Rental: ₹{item.price}</p>
                      <p>Security Deposit: ₹{item.deposit}</p>
                    </div>

                  </div>

                ))}

              </div>

              <hr />

              {/* ORDER SUMMARY */}

              <div className="admin-order-summary">

                <h4>Order Summary</h4>

                <p>
                  <span>Total Rental:</span>
                  <strong>₹{order.rentalTotal}</strong>
                </p>

                <p>
                  <span>Security Deposit:</span>
                  <strong>₹{order.totalDeposit}</strong>
                </p>

                <div className="admin-total-payable">
                  <span>Total Payable:</span>
                  <strong>₹{order.totalPayable}</strong>
                </div>

              </div>

              <hr />

              {/* PAYMENT INFORMATION */}

              <div className="admin-payment-info">

                <h4>Payment Information</h4>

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

                <p>
                  <strong>Payment ID:</strong>{" "}
                  {order.razorpayPaymentId || "Not available"}
                </p>

              </div>

              <hr />

              {/* UPDATE STATUS */}

              <div className="admin-status-control">

                <label>Update Order Status</label>

                <select
                  value={order.status || "Pending"}
                  onChange={(e) =>
                    updateStatus(order._id, e.target.value)
                  }
                  disabled={updatingOrderId === order._id}
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>

                {updatingOrderId === order._id && (
                  <p>Updating status...</p>
                )}

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default AdminOrders;