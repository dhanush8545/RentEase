import React, { useState, useEffect } from "react";
import API from "../services/api";

function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH ALL CUSTOMERS
  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await API.get("/admin/customers", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setCustomers(response.data.customers || []);

    } catch (err) {
      console.error("Fetch Customers Error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to fetch customers."
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // GET CUSTOMER INITIALS
  const getInitials = (name) => {
    if (!name) return "C";

    return name
      .split(" ")
      .filter(Boolean)
      .map((word) => word[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <div className="admin-customers">

      {/* CUSTOMER HEADING */}

      <div className="admin-customers-heading">
        <h2>Manage Customers</h2>

        <p>
          View and manage registered RentEase customers.
        </p>

        <span>
          Total Customers: {customers.length}
        </span>
      </div>

      {/* ERROR MESSAGE */}

      {error && (
        <p className="admin-error-message">
          {error}
        </p>
      )}

      {/* LOADING */}

      {loading ? (

        <p className="admin-loading">
          Loading customers...
        </p>

      ) : customers.length === 0 ? (

        <div className="admin-empty-customers">
          <h3>No Registered Customers</h3>

          <p>
            Registered customers will appear here.
          </p>
        </div>

      ) : (

        /* CUSTOMER LIST */

        <div className="admin-customer-list">

          {customers.map((customer) => (

            <div
              className="admin-customer-card"
              key={customer._id}
            >

              {/* CUSTOMER AVATAR */}

              <div className="customer-avatar">
                {getInitials(customer.fullName)}
              </div>

              {/* CUSTOMER INFORMATION */}

              <div className="admin-customer-info">

                <h3>{customer.fullName}</h3>

                <span className="customer-role">
                  Registered Customer
                </span>

                <div className="customer-details">

                  <p>
                    <strong>Email:</strong>
                    <span>{customer.email}</span>
                  </p>

                  <p>
                    <strong>Customer ID:</strong>
                    <span>{customer._id}</span>
                  </p>

                  <p>
                    <strong>Registered:</strong>
                    <span>
                      {customer.createdAt
                        ? new Date(customer.createdAt).toLocaleDateString("en-IN")
                        : "Not available"}
                    </span>
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default AdminCustomers;