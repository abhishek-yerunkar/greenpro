import React, { useState } from "react";
import {
  FaArrowLeft,
  FaHome,
  FaStar,
  FaBell,
  FaShoppingCart,
  FaUser,
  FaTint,
  FaHeart,
  FaSearch,
} from "react-icons/fa";
import "./WaterPlant.css";

const allPlants = [
  {
    id: 1,
    name: "Jada",
    description:
      "A vibrant indoor plant with lush green leaves, perfect for adding life to your home.",
    water: "150 ml",
    image: "/jada.png",
    price: 65.0,
    category: "Indoor",
    rating: 4.5,
  },
  {
    id: 2,
    name: "Monstera",
    description:
      "Large glossy leaves with natural holes, thrives in medium to bright light.",
    water: "200 ml",
    image: "/monstera.png",
    price: 80.0,
    category: "Indoor",
    rating: 4.8,
  },
  {
    id: 3,
    name: "Peace Lily",
    description:
      "Elegant white blooms and lush green foliage. Prefers indirect light.",
    water: "120 ml",
    image: "/peace.jpg",
    price: 55.0,
    category: "Flowering",
    rating: 4.6,
  },
  {
    id: 4,
    name: "Snake Plant",
    description:
      "Low-maintenance plant that thrives in low light and purifies air.",
    water: "100 ml",
    image: "/snake.jpeg",
    price: 45.0,
    category: "Indoor",
    rating: 4.4,
  },
  {
    id: 5,
    name: "Bonsai",
    description:
      "A miniature tree with beautiful branches, symbolizing harmony and balance.",
    water: "80 ml",
    image: "/mini bonsai.jpg",
    price: 120.0,
    category: "Decorative",
    rating: 4.9,
  },
];

const categories = ["All", "Indoor", "Flowering", "Decorative"];

const WaterPlant = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  const addToCart = (plant) => {
    if (!cart.find((item) => item.id === plant.id)) {
      setCart([...cart, plant]);
    }
  };

  const filteredPlants = allPlants.filter(
    (plant) =>
      (selectedCategory === "All" || plant.category === selectedCategory) &&
      plant.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="waterplant-page">
      {/* Top Bar */}
      <header className="top-bar">
        <FaArrowLeft className="back-icon" />
        <h1>Water Plants</h1>
      </header>

      {/* Search + Filter */}
      <div className="search-filter-bar">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search plants..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="category-filter">
          {categories.map((cat) => (
            <button
              key={cat}
              className={selectedCategory === cat ? "active" : ""}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Plant Grid */}
      <div className="plant-list">
        {filteredPlants.map((plant) => (
          <div key={plant.id} className="plant-card">
            {/* Favorite Icon */}
            <div
              className={`favorite-icon ${
                favorites.includes(plant.id) ? "active" : ""
              }`}
              onClick={() => toggleFavorite(plant.id)}
            >
              <FaHeart />
            </div>

            {/* Plant Image */}
            <img src={plant.image} alt={plant.name} className="plant-image" />

            {/* Name */}
            <h2 className="plant-name">{plant.name}</h2>

            {/* Rating */}
            <div className="plant-rating">
              {Array.from({ length: 5 }, (_, i) => (
                <FaStar
                  key={i}
                  className={i < Math.round(plant.rating) ? "filled" : ""}
                />
              ))}
              <span>{plant.rating.toFixed(1)}</span>
            </div>

            {/* Price */}
            <div className="plant-price">${plant.price.toFixed(2)}</div>

            {/* Description */}
            <p className="plant-description">{plant.description}</p>

            {/* Water */}
            <div className="water-amount">
              <FaTint className="water-icon" />
              <span>{plant.water}</span>
            </div>

            {/* Add to Cart */}
            <button
              className="checkout-btn"
              onClick={() => addToCart(plant)}
            >
              {cart.find((item) => item.id === plant.id)
                ? "Go to Cart"
                : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <FaHome className="active" />
        <FaStar />
        <FaBell />
        <div className="cart-icon">
          <FaShoppingCart />
          {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
        </div>
        <FaUser />
      </nav>
    </div>
  );
};

export default WaterPlant;
