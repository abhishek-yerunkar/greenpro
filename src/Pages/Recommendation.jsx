// src/Pages/Recommendation.jsx
import React from "react";
import "./Recommendation.css";
import {
  FaBars,
  FaBell,
  FaStar,
  FaHeart,
  FaChevronRight,
  FaChevronCircleRight,
  FaHome,
  FaCrown,
  FaShoppingBag,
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
    name: "Free shipping",
    size: "When ordering from 40$",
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

const Recommendation = () => {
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
        {["All", "Cacti", "In pots", "Dried flowers"].map((chip, i) => (
          <button key={i} className={`chip ${i === 1 ? "active" : ""}`}>
            {chip}
          </button>
        ))}
      </div>

      {/* Sorting */}
      <div className="sort-row">
        Popularity <FaChevronRight className="arrow-icon" />
      </div>

      {/* Plant Cards */}
      <div className="plant-list">
        {plantData.map((item) => (
          <div key={item.id} className="plant-card-vertical">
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
                <FaHeart className="heart-icon" />
              </div>
              {item.freeShipping && (
                <div className="free-shipping-banner">
                  Free shipping <span className="highlight">from 40$</span>
                </div>
              )}
            </div>
            <FaChevronCircleRight className="arrow-indicator" />
          </div>
        ))}
      </div>

      {/* Bottom Nav */}
      <div className="bottom-nav">
        <FaHome className="nav-icon" />
        <FaCrown className="nav-icon" />
        <FaHeart className="nav-icon active" />
        <FaShoppingBag className="nav-icon" />
        <FaUser className="nav-icon" />
      </div>
    </div>
  );
};

export default Recommendation;
