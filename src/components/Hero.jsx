import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <p className="hero-tag">
          SMART RENTING. BETTER LIVING.
        </p>

        <h1>
          Make Your Space
          <br />
          Feel Like <span>Home.</span>
        </h1>

        <p className="hero-description">
          Rent premium furniture and home appliances
          at affordable monthly prices. Live comfortably
          without the burden of ownership.
        </p>

        <div className="hero-buttons">

          <Link to="/products" className="primary-btn">
            Explore Products <ArrowRight size={18} />
          </Link>

          <a href="#categories" className="secondary-btn">
            Explore Categories
          </a>

        </div>

      </div>

      <div className="hero-image">

        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000"
          alt="Modern living room"
        />

      </div>

    </section>
  );
}

export default Hero;