import React, { useState, useEffect } from "react";
import API from "../services/api";

function AdminProducts() {
  const initialProduct = {
    name: "",
    category: "",
    price: "",
    deposit: "",
    image: "",
    description: ""
  };

  const [product, setProduct] = useState(initialProduct);
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const getToken = () => localStorage.getItem("token");

  // FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/products");

      setProducts(response.data.products || []);
    } catch (err) {
      console.error("Fetch Products Error:", err);
      setError("Unable to fetch products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  // CLEAR FORM
  const clearForm = () => {
    setProduct(initialProduct);
    setEditingId(null);
  };

  // ADD OR UPDATE PRODUCT
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");
    setSaving(true);

    try {
      const token = getToken();

      if (!token) {
        setError("Please login as admin.");
        return;
      }

      const productData = {
        ...product,
        price: Number(product.price),
        deposit: Number(product.deposit)
      };

      let response;

      if (editingId) {
        response = await API.put(
          `/products/${editingId}`,
          productData,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
      } else {
        response = await API.post(
          "/products",
          productData,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
      }

      setMessage(
        response.data.message ||
        (editingId
          ? "Product updated successfully!"
          : "Product added successfully!")
      );

      clearForm();
      await fetchProducts();

    } catch (err) {
      console.error("Product Error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to save product."
      );
    } finally {
      setSaving(false);
    }
  };

  // EDIT PRODUCT
  const handleEdit = (item) => {
    setProduct({
      name: item.name || "",
      category: item.category || "",
      price: item.price ?? "",
      deposit: item.deposit ?? "",
      image: item.image || "",
      description: item.description || ""
    });

    setEditingId(item._id);
    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // DELETE PRODUCT
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    setMessage("");
    setError("");

    try {
      const token = getToken();

      const response = await API.delete(
        `/products/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage(
        response.data.message || "Product deleted successfully!"
      );

      await fetchProducts();

    } catch (err) {
      console.error("Delete Product Error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to delete product."
      );
    }
  };

  return (
    <div className="admin-products">

      {/* PRODUCT FORM */}

      <div className="admin-product-form">

        <h2>
          {editingId ? "Edit Product" : "Add New Product"}
        </h2>

        {message && (
          <p className="admin-success-message">
            {message}
          </p>
        )}

        {error && (
          <p className="admin-error-message">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>

          <div className="admin-form-grid">

            <input
              type="text"
              name="name"
              placeholder="Product Name"
              value={product.name}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="category"
              placeholder="Category"
              value={product.category}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="price"
              placeholder="Monthly Rental Price (₹)"
              value={product.price}
              onChange={handleChange}
              min="1"
              required
            />

            <input
              type="number"
              name="deposit"
              placeholder="Security Deposit (₹)"
              value={product.deposit}
              onChange={handleChange}
              min="0"
              required
            />

          </div>

          <input
            type="url"
            name="image"
            placeholder="Product Image URL"
            value={product.image}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Product Description"
            value={product.description}
            onChange={handleChange}
            rows="4"
          />

          <div className="admin-form-buttons">

            <button
              type="submit"
              className="admin-submit-btn"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : editingId
                ? "Update Product"
                : "Add Product"}
            </button>

            {editingId && (
              <button
                type="button"
                className="admin-cancel-btn"
                onClick={clearForm}
              >
                Cancel Edit
              </button>
            )}

          </div>

        </form>
      </div>

      {/* ALL PRODUCTS */}

      <div className="admin-product-management">

        <h2>All Products ({products.length})</h2>

        {loading ? (
          <p>Loading products...</p>
        ) : products.length === 0 ? (
          <p>No products available.</p>
        ) : (

          <div className="admin-product-list">

            {products.map((item) => (

              <div
                className="admin-product-card"
                key={item._id}
              >

                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />

                <div className="admin-product-info">

                  <h3>{item.name}</h3>

                  <p>
                    Category: {item.category}
                  </p>

                  <p>
                    Monthly Rental: ₹{item.price}
                  </p>

                  <p>
                    Security Deposit: ₹{item.deposit}
                  </p>

                  <p>
                    Availability:{" "}
                    <span className={
                      item.availability
                        ? "available-status"
                        : "unavailable-status"
                    }>
                      {item.availability
                        ? "Available"
                        : "Unavailable"}
                    </span>
                  </p>

                  <div className="admin-product-buttons">

                    <button
                      className="admin-edit-btn"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>

                    <button
                      className="admin-delete-btn"
                      onClick={() => handleDelete(item._id)}
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default AdminProducts;