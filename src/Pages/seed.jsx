import React from "react";
import {
  FaBars,
  FaBell,
  FaHome,
  FaSeedling,
  FaShoppingCart,
  FaUser,
} from "react-icons/fa";
import "./Seed.css";

const Seed = () => {
  const fruits = [
    "🍎 Apple",
    "🍊 Orange",
    "🫐 Blueberry",
    "🍓 Strawberry",
    "🍇 Grapes",
  ];

  return (
    <div className="seed-page">
      {/* Top Bar */}
      <header className="top-bar" role="banner">
        <button
          className="icon-button left"
          aria-label="Open menu"
          type="button"
        >
          <FaBars />
        </button>
        <h1 className="logo-title">GreenGenie</h1>
        <button
          className="icon-button right"
          aria-label="View notifications"
          type="button"
        >
          <FaBell />
        </button>
      </header>

      {/* Section Title */}
      <h2 className="section-title">Suggested Seed Package</h2>

      {/* Seed Package Image */}
      <div className="seed-box" role="img" aria-label="Seed Package Box">
        <div className="box-placeholder">📦</div>
      </div>

      {/* Fruits Grid */}
      <section className="icon-grid" aria-label="Fruit options">
        {fruits.map((item, index) => {
          const [emoji, name] = item.split(" ");
          return (
            <div className="icon-item" key={index} role="group" aria-label={name}>
              <div className="fruit-emoji" aria-hidden="true">
                {emoji}
              </div>
              <span>{name}</span>
            </div>
          );
        })}
      </section>

      {/* Description Box */}
      <section className="main-box" aria-labelledby="bundle-title">
        <h3 id="bundle-title">Fruit Bundle #3</h3>
        <p>
          A delicious seasonal mix of fresh fruits including apples, oranges,
          blueberries, strawberries, and grapes.
        </p>
        <div className="subscription-duration">1 Month</div>
      </section>

      {/* Add to Cart Row */}
      <div className="action-row">
        <button className="cart-btn" type="button" aria-label="Add Fruit Bundle #3 to cart">
          <FaShoppingCart aria-hidden="true" />
          <span>Add to Cart</span>
        </button>
        <div className="price-tag" aria-label="Price">
          $15
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="bottom-nav" aria-label="Primary navigation">
        <button
          className="bottom-nav-icon active"
          aria-current="page"
          aria-label="Home"
          type="button"
        >
          <FaHome />
        </button>
        <button className="bottom-nav-icon" aria-label="Seeds" type="button">
          <FaSeedling />
        </button>
        <button className="bottom-nav-icon" aria-label="User Profile" type="button">
          <FaUser />
        </button>
      </nav>
    </div>
  );
};

export default Seed;
