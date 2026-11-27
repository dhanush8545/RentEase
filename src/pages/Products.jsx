import React, { useState, useEffect, useContext } from "react";
import { useLocation } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CartContext } from "../components/CartContext";
import API from "../services/api";

import { Search, ShoppingCart, Check } from "lucide-react";

function Products() {
  const { addToCart } = useContext(CartContext);
  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addedProduct, setAddedProduct] = useState(null);

  // Read search term from Navbar URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const search = params.get("search") || "";

    setSearchTerm(search);
  }, [location.search]);

  // Fetch products from MongoDB
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");
        setProducts(response.data.products || []);
      } catch (error) {
        console.error("Product Fetch Error:", error);
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Add product to cart
  const handleAddToCart = (product) => {
    addToCart(product);

    const productId = product._id || product.id;

    setAddedProduct(productId);

    setTimeout(() => {
      setAddedProduct(null);
    }, 1500);
  };

  // Filter products by category and search
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Navbar />

      <section className="products-page">

        {/* PAGE HEADING */}
        <div className="products-heading">
          <p>OUR COLLECTION</p>

          <h1>Explore Our Products</h1>

          <span>
            Find the perfect furniture and appliances for your home.
            Quality products at affordable monthly prices.
          </span>
        </div>

        {/* SEARCH BOX */}
        <div className="search-box">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search furniture and appliances..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {searchTerm && (
            <button onClick={() => setSearchTerm("")}>
              Clear
            </button>
          )}
        </div>

        {/* CATEGORY FILTERS */}
        <div className="category-filters">
          {["All", "Furniture", "Appliances", "Bedroom"].map(
            (category) => (
              <button
                key={category}
                className={
                  selectedCategory === category
                    ? "active-filter"
                    : ""
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            )
          )}
        </div>

        {/* PRODUCT COUNT */}
        {!loading && !error && (
          <div className="products-result">
            <p>
              Showing <strong>{filteredProducts.length}</strong> products
            </p>
          </div>
        )}

        {/* PRODUCTS */}
        <div className="products-container">

          {loading ? (
            <div className="products-message">
              <p>Loading products...</p>
            </div>

          ) : error ? (
            <div className="products-message">
              <p>{error}</p>
            </div>

          ) : filteredProducts.length > 0 ? (

            filteredProducts.map((product) => {
              const productId = product._id || product.id;

              return (
                <div className="product-card" key={productId}>

                  {/* PRODUCT IMAGE */}
                  <div className="product-image">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />

                    <span
                      className={
                        product.availability
                          ? "available-tag"
                          : "unavailable-tag"
                      }
                    >
                      {product.availability
                        ? "Available"
                        : "Unavailable"}
                    </span>
                  </div>

                  {/* PRODUCT DETAILS */}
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

                    {/* ADD TO CART */}
                    <button
                      className="add-cart-btn"
                      onClick={() => handleAddToCart(product)}
                      disabled={!product.availability}
                    >
                      {addedProduct === productId ? (
                        <>
                          <Check size={17} />
                          Added to Cart
                        </>
                      ) : product.availability ? (
                        <>
                          <ShoppingCart size={17} />
                          Add to Cart
                        </>
                      ) : (
                        "Unavailable"
                      )}
                    </button>

                  </div>
                </div>
              );
            })

          ) : (
            <div className="products-message">
              <h3>No Products Found</h3>

              <p>
                Try another search or select a different category.
              </p>
            </div>
          )}

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Products;