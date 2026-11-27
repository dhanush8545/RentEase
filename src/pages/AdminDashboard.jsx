import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import API from "../services/api";
import AdminProducts from "../components/AdminProducts";
import AdminOrders from "../components/AdminOrders";
import AdminCustomers from "../components/AdminCustomers";

function AdminDashboard() {

  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalCustomers: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch dashboard statistics
  useEffect(() => {

    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await API.get("/admin/stats", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        setStats(response.data.stats);

      } catch (error) {
        console.log("Dashboard Error:", error);

        setError(
          error.response?.data?.message ||
          "Unable to load dashboard statistics."
        );

      } finally {
        setLoading(false);
      }
    };

    fetchStats();

  }, []);

  return (
    <>
      <Navbar />

      <section className="admin-dashboard">

        <h1>Admin Dashboard</h1>
        <p>Welcome to the RentEase Administration Panel.</p>

        {loading ? (
          <h3>Loading dashboard statistics...</h3>
        ) : error ? (
          <h3>{error}</h3>
        ) : (

          <div className="admin-stats">

            <div className="admin-stat-card">
              <h3>Total Products</h3>
              <h2>{stats.totalProducts}</h2>
            </div>

            <div className="admin-stat-card">
              <h3>Total Orders</h3>
              <h2>{stats.totalOrders}</h2>
            </div>

            <div className="admin-stat-card">
              <h3>Total Customers</h3>
              <h2>{stats.totalCustomers}</h2>
            </div>

          </div>

        )}

        <div className="admin-sections">

          <div className="admin-section-card">
            <h2>Manage Products</h2>
            <p>Add, edit and delete rental products.</p>
          </div>

          <div className="admin-section-card">
            <h2>Manage Orders</h2>
            <p>View customer orders and update order status.</p>
          </div>

          <div className="admin-section-card">
            <h2>Manage Customers</h2>
            <p>View registered customer information.</p>
          </div>

        </div>

        {/* Product Management */}
        <AdminProducts />

        {/* Order Management */}
        <AdminOrders />

        {/* Customer Management */}
<AdminCustomers />

      </section>

      <Footer />
    </>
  );
}

export default AdminDashboard;