import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

function Categories() {

  const categories = [
    {
      name: "Furniture",
      description: "Comfortable furniture for everyday living.",
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700"
    },
    {
      name: "Appliances",
      description: "Essential appliances for your home.",
      image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=700"
    },
    {
      name: "Bedroom",
      description: "Create your perfect sleeping space.",
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700"
    },
    {
      name: "Living Room",
      description: "Make your living space feel like home.",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700"
    }
  ];

  return (
    <section className="categories section" id="categories">

      <div className="section-heading">
        <p>EXPLORE OUR COLLECTION</p>
        <h2>Find Everything Your Home Needs</h2>
        <span>
          Discover affordable rentals for every corner of your home.
        </span>
      </div>

      <div className="category-grid">

        {categories.map((category) => (

          <Link
            to="/products"
            className="category-card"
            key={category.name}
          >

            <img
              src={category.image}
              alt={category.name}
              loading="lazy"
            />

            <div className="category-overlay">

              <h3>{category.name}</h3>

              <p>{category.description}</p>

              <span className="category-explore">
                Explore Collection
                <ArrowUpRight size={18} />
              </span>

            </div>

          </Link>

        ))}

      </div>

    </section>
  );
}

export default Categories;