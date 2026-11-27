import React, { useContext } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CartContext } from "../components/CartContext";
import { ShoppingBag, Trash2, Plus, Minus } from "lucide-react";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity
  } = useContext(CartContext);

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

  // Calculate total quantity
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <section className="cart-page">

        {/* PAGE HEADING */}
        <div className="cart-heading">
          <p>YOUR RENTAL SELECTION</p>
          <h1>My Shopping Cart</h1>
          <span>
            Review your selected furniture and appliances.
          </span>
        </div>

        {cartItems.length === 0 ? (

          /* EMPTY CART */
          <div className="empty-cart">
            <ShoppingBag size={55} />

            <h2>Your Cart is Empty!</h2>

            <p>
              You haven't added any products yet.
              Explore our collection and find something you love.
            </p>

            <Link to="/products" className="checkout-btn">
              Explore Products
            </Link>
          </div>

        ) : (

          /* CART CONTENT */
          <div className="cart-container">

            {/* CART ITEMS */}
            <div className="cart-items">

              <div className="cart-items-heading">
                <h2>Selected Products</h2>
                <span>{totalItems} Items</span>
              </div>

              {cartItems.map((item) => {

                const productId = item._id || item.id;

                return (
                  <div className="cart-item" key={productId}>

                    <div className="cart-item-image">
                      <img
                        src={item.image}
                        alt={item.name}
                      />
                    </div>

                    <div className="cart-item-info">

                      <h3>{item.name}</h3>

                      <p className="cart-item-price">
                        ₹{item.price} <span>/ month</span>
                      </p>

                      <p className="cart-item-deposit">
                        Security Deposit: ₹{item.deposit}
                      </p>

                      {/* QUANTITY CONTROLS */}
                      <div className="quantity-controls">

                        <button
                          onClick={() => decreaseQuantity(productId)}
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={15} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() => increaseQuantity(productId)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={15} />
                        </button>

                      </div>

                      {/* REMOVE BUTTON */}
                      <button
                        onClick={() => removeFromCart(productId)}
                        className="remove-btn"
                      >
                        <Trash2 size={15} />
                        Remove
                      </button>

                    </div>

                    <div className="cart-item-total">
                      <strong>
                        ₹{item.price * item.quantity}
                      </strong>
                      <span>/ month</span>
                    </div>

                  </div>
                );
              })}

              <Link to="/products" className="continue-shopping">
                ← Continue Shopping
              </Link>

            </div>

            {/* RENTAL SUMMARY */}
            <div className="cart-summary">

              <h2>Rental Summary</h2>

              <p>
                Total Products
                <strong>{totalItems}</strong>
              </p>

              <p>
                Monthly Rental
                <strong>₹{totalPrice}</strong>
              </p>

              <p>
                Security Deposit
                <strong>₹{totalDeposit}</strong>
              </p>

              <hr />

              <div className="cart-grand-total">
                <span>Total Amount</span>
                <h3>₹{totalPrice + totalDeposit}</h3>
              </div>

              <p className="cart-summary-note">
                Monthly rental and security deposit are included.
              </p>

              <Link to="/checkout" className="checkout-btn">
                Proceed to Checkout →
              </Link>

            </div>

          </div>
        )}

      </section>

      <Footer />
    </>
  );
}

export default Cart;