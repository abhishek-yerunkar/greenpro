// src/Pages/Recommendation.jsx
import React, { useState } from "react";
import "./Recommendation.css";
import {
  FaBars,
  FaBell,
  FaStar,
  FaHeart,
  FaChevronRight,
  FaChevronCircleRight,
  FaHome,
  FaShoppingCart,
  FaUser,
} from "react-icons/fa";

const plantData = [
  {
    id: 1,
    name: "Echeveria",
    size: "From 3 inch",
    price: "25 $",
    rating: 5.0,
    image: "/eheveria.png",
    freeShipping: false,
  },
  {
    id: 2,
    name: "Prickly Pear",
    size: "From 5 inch",
    price: "20 $",
    rating: 4.8,
    image: "/prickly.png",
    freeShipping: false,
  },
  {
    id: 3,
    name: "Delivery Offer",
    size: "Free shipping from 40$",
    price: "",
    rating: null,
    image: "/deliverylogo.png",
    freeShipping: true,
  },
  {
    id: 4,
    name: "Sansevieria",
    size: "From 8 inch",
    price: "20 $",
    rating: 4.5,
    image: "/eheveria.png",
    freeShipping: false,
  },
];

const categories = ["All", "Cacti", "In pots", "Dried flowers"];

const Recommendation = () => {
  const [activeCategory, setActiveCategory] = useState("Cacti");
  const [activeNav, setActiveNav] = useState("home");

  return (
    <div className="recommendation-page">
      {/* Top Bar */}
      <div className="top-bar">
        <FaBars className="top-icon" />
        <div className="top-logo">
          <img src="/greengenie logo.jpeg" alt="GreenGenie" className="logo-img" />
          <span className="logo-text">GreenGenie</span>
        </div>
        <FaBell className="top-icon" />
      </div>

      {/* Page Title */}
      <h2 className="title">Recommendations</h2>

      {/* Category Chips */}
      <div className="category-chips">
        {categories.map((chip, i) => (
          <button
            key={i}
            className={`chip ${chip === activeCategory ? "active" : ""}`}
            onClick={() => setActiveCategory(chip)}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Sorting */}
      <div className="sort-row">
        <span>Sort by Popularity</span>
        <FaChevronRight className="arrow-icon" />
      </div>

      {/* Plant Cards */}
      <div className="plant-list">
        {plantData.map((item) => (
          <div
            key={item.id}
            className={`plant-card-vertical ${item.freeShipping ? "free-shipping" : ""}`}
          >
            <img src={item.image} alt={item.name} className="plant-image" />
            <div className="plant-details">
              <div className="name-row">
                <span className="plant-name">{item.name}</span>
                {item.rating && (
                  <span className="plant-rating">
                    <FaStar className="star-icon" /> {item.rating}
                  </span>
                )}
              </div>
              <div className="plant-size">{item.size}</div>
              <div className="plant-price-heart">
                <span className="plant-price">{item.price}</span>
                {!item.freeShipping && <FaHeart className="heart-icon" />}
              </div>
              {item.freeShipping && (
                <div className="free-shipping-banner">
                  Free shipping <span className="highlight">from 40$</span>
                </div>
              )}
            </div>
            {!item.freeShipping && <FaChevronCircleRight className="arrow-indicator" />}
          </div>
        ))}
      </div>

      {/* =====================
          Bottom Navigation
      ====================== */}
      <div className="bottom-nav">
        <FaHome
          className={activeNav === "home" ? "active" : ""}
          onClick={() => setActiveNav("home")}
        />
        <FaHeart
          className={activeNav === "favorites" ? "active" : ""}
          onClick={() => setActiveNav("favorites")}
        />
        <FaShoppingCart
          className={activeNav === "cart" ? "active" : ""}
          onClick={() => setActiveNav("cart")}
        />
        <FaUser
          className={activeNav === "account" ? "active" : ""}
          onClick={() => setActiveNav("account")}
        />
      </div>
    </div>
  );
};

export default Recommendation;
