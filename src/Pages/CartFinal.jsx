import React from "react";
import {
  FaHeart,
  FaMinus,
  FaPlus,
  FaHome,
  FaShoppingCart,
  FaSeedling,
  FaUser,
  FaBell,
  FaBars,
} from "react-icons/fa";
import "./CartFinal.css";
import logo from "/greengenie logo.jpeg";

const CartFinal = () => {
  return (
    <div className="cart-page">
      {/* Top Bar */}
      <div className="cart-top-bar">
        <div className="logo-section">
          <img src={logo} alt="Logo" className="logo" />
          <span className="brand-name">GreenGenie</span>
        </div>
        <div>
          <FaBars style={{ marginRight: "15px" }} />
          <FaBell />
        </div>
      </div>

      {/* Title */}
      <div className="cart-title">My Cart</div>

      {/* Cart Items */}
      <div className="cart-item-card">
        <img src="/ficus.jpg" alt="plant" className="cart-item-img" />
        <div className="cart-item-details">
          <h3>Ficus Plant</h3>
          <p>Indoor | Medium Size</p>
          <div className="cart-item-footer">
            <div className="quantity-box">
              <FaMinus />
              <span>1</span>
              <FaPlus />
            </div>
            <div className="price">₹599</div>
          </div>
        </div>
        <FaHeart className="fav-icon" />
      </div>

      <div className="cart-item-card">
        <img src="/areca.jpg" alt="plant" className="cart-item-img" />
        <div className="cart-item-details">
          <h3>Areca Palm</h3>
          <p>Indoor | Large Size</p>
          <div className="cart-item-footer">
            <div className="quantity-box">
              <FaMinus />
              <span>2</span>
              <FaPlus />
            </div>
            <div className="price">₹899</div>
          </div>
        </div>
        <FaHeart className="fav-icon" />
      </div>

      {/* Coupon Section */}
      <div className="coupon-section">
        <input type="text" placeholder="Apply Coupon Code" />
        <span style={{ color: "var(--green-dark)", fontWeight: "500" }}>
          Apply
        </span>
      </div>

      {/* Delivery Section */}
      <div className="delivery-section">
        <span>Delivery Charges</span>
        <span className="delivery-price">₹50</span>
      </div>

      {/* Saved for Later */}
      <div className="saved-section">
        <h4>Saved for Later <span className="item-count">2 items</span></h4>

        <div className="saved-card">
          <img src="/snake.jpeg" alt="saved plant" />
          <div>
            <p>Snake Plant</p>
            <span>Thrive in low light</span>
          </div>
        </div>

        <div className="saved-card">
          <img src="/peace.jpg" alt="saved plant" />
          <div>
            <p>Peace Lily</p>
            <span>Purifies air</span>
          </div>
        </div>
      </div>

      {/* Spacer */}
      <div className="spacer"></div>

      {/* Checkout Bar */}
      <div className="checkout-bar">
        <div className="total-price">Total: ₹1,548</div>
        <button className="checkout-btn">Checkout</button>
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <FaHome />
        <FaHeart />
        <FaShoppingCart />
        <FaSeedling />
        <FaUser />
      </div>
    </div>
  );
};

export default CartFinal;
