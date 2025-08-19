import React from "react";
import "./Seed.css";
import {
  FaBars,
  FaBell,
  FaSeedling,
  FaHeart,
  FaShoppingCart,
  FaHome,
} from "react-icons/fa";
import logo from "/greengenie logo.jpeg";

const SeedPage = () => {
  return (
    <div className="subscription-details-page">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="icon-wrapper">
          <FaBars className="left-icon" aria-label="Menu" />
        </div>

        <div className="logo-center">
          <img src={logo} alt="GreenGenie Logo" className="logo-img" />
          <div className="logo-text">
            Green<span>Genie</span>
          </div>
        </div>

        <div className="icon-wrapper">
          <FaBell className="right-icon" aria-label="Notifications" />
        </div>
      </div>

      {/* Scrollable Main Content */}
      <main className="subscription-content">
        <h2 className="title">Suggested Seed Package</h2>

        {/* 📦 Package Box Card */}
        <div className="bundle-card seed-box">
          <div className="box-image" role="img" aria-label="Package box">
            📦
          </div>
          <h3 className="bundle-name">Seed Box</h3>
          <p className="bundle-description">
            A sturdy box designed to protect and organize your custom seed packages.
          </p>
          <div className="price-row">
            <button className="add-to-cart">Add to Cart</button>
            <span className="price">$5</span>
          </div>
        </div>

        {/* 🍍🍊🥝🍐 Fruit Bundle Card */}
        <div className="bundle-card fruit-bundle">
          <div className="bundle-options">
            <div className="small-box" role="img" aria-label="Kiwi">🥝</div>
            <div className="small-box" role="img" aria-label="Pineapple">🍍</div>
            <div className="small-box" role="img" aria-label="Orange">🍊</div>
            <div className="small-box" role="img" aria-label="Pear">🍐</div>
          </div>
          <h3 className="bundle-name">Fruit Bundle #3</h3>
          <p className="bundle-description">
            A mixed fruit box containing different types of customized seeds:
            kiwi, pineapple, orange, and pear.
          </p>
          <div className="price-row">
            <button className="add-to-cart">Add to Cart</button>
            <span className="price">$15</span>
          </div>
        </div>
      </main>

      {/* Sticky Bottom Navigation */}
      <div className="bottom-nav">
        <FaHome className="nav-icon" />
        <FaSeedling className="nav-icon" />
        <FaHeart className="nav-icon" />
        <FaShoppingCart className="nav-icon" />
      </div>
    </div>
  );
};

export default SeedPage;
