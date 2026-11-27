import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  User,
  Search,
  LogOut,
  X
} from "lucide-react";

import { CartContext } from "./CartContext";

function Navbar() {
  const { cartItems } = useContext(CartContext);
  const navigate = useNavigate();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  // Get logged-in user
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Calculate cart quantity
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();

    if (searchValue.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchValue.trim())}`);
      setSearchOpen(false);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar">

      <div className="logo">
        <Link to="/">RentEase<span>.</span></Link>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Products</Link></li>
        <li><a href="/#categories">Categories</a></li>
        <li><a href="/#about">About Us</a></li>
      </ul>

      <div className="nav-actions">

        {/* SEARCH */}
        <button
          className="navbar-search-btn"
          onClick={() => setSearchOpen(!searchOpen)}
          aria-label="Open search"
        >
          {searchOpen ? <X size={21} /> : <Search size={21} />}
        </button>

        <Link to="/cart" className="cart-link">
          <ShoppingCart size={21} />

          {totalItems > 0 && (
            <span className="cart-count">{totalItems}</span>
          )}
        </Link>

        {user ? (
          <>
            {user.role === "admin" && (
              <Link to="/admin-dashboard" className="welcome-user">
                Admin Dashboard
              </Link>
            )}

            <Link to="/my-orders" className="welcome-user">
              My Orders
            </Link>

            <Link to="/profile" className="welcome-user">
              Hi, {user.fullName}
            </Link>

            <button onClick={handleLogout} className="login-btn">
              <LogOut size={17} /> Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="login-btn">
            <User size={17} /> Login
          </Link>
        )}

      </div>

      {/* SEARCH FORM */}
      {searchOpen && (
        <form className="navbar-search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            autoFocus
          />

          <button type="submit">
            Search
          </button>
        </form>
      )}

    </nav>
  );
}

export default Navbar;