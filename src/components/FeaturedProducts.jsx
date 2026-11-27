import React from "react";
import products from "../data/products";
import { ShoppingCart } from "lucide-react";

function FeaturedProducts() {

  return (
    <section className="featured section">

      <div className="section-heading">
        <p>OUR POPULAR PICKS</p>
        <h2>Featured Products</h2>
      </div>

      <div className="product-grid">

        {products.map((product) => (

          <div className="product-card" key={product.id}>

            <div className="product-image">

              <img
                src={product.image}
                alt={product.name}
              />

              <span className="available-tag">
                Available
              </span>

            </div>

            <div className="product-info">

              <p className="product-category">
                {product.category}
              </p>

              <h3>{product.name}</h3>

              <div className="product-price">
                <h3>₹{product.price}</h3>
                <span>/ month</span>
              </div>

              <p className="deposit">
                Security Deposit: ₹{product.deposit}
              </p>

              <button className="add-cart-btn">
                <ShoppingCart size={17} />
                Add to Cart
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default FeaturedProducts;