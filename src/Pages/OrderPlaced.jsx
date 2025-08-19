import React from "react";
import {
  FaBars,
  FaBell,
  FaHome,
  FaHeart,
  FaShoppingCart,
  FaUser,
  FaStar,
} from "react-icons/fa";
import "./OrderPlaced.css";
import logo from "/greengenie logo.jpeg";
import plant1 from "/monstera.png"; // Replace with your actual image path
import plant2 from "/bundle.png"; // Replace with your actual image path
import sprout from "/sprout.png"; // Replace with your actual image path

const OrderPlaced = () => {
  return (
    <div className="order-placed-page">
      {/* Top Bar */}
      <div className="top-bar">
        <FaBars className="icon icon-left" />
        <img src={logo} alt="GreenGenie" className="logo" />
        <FaBell className="icon icon-right" />
      </div>

      {/* Main Content */}
      <div className="order-content">
        <h2 className="order-title">Order Placed!</h2>
        <p className="order-id">Order #8542</p>

        {/* Order Items */}
        <div className="order-item">
          <img src={plant1} alt="Monstera" className="order-img" />
          <div className="order-info">
            <h3>Monstera Adonsonii</h3>
            <p>Monstera family</p>
            <div className="rating">
              <FaStar /> <span>4.8</span>
            </div>
          </div>
          <div className="order-price">
            <span className="qty">x2</span>
            <span className="price">$30</span>
          </div>
        </div>

        <div className="order-item">
          <img src={plant2} alt="Fruit Bundle" className="order-img" />
          <div className="order-info">
            <h3>Fruit Bundle #3</h3>
            <p>Customized seeds</p>
            <div className="rating">
              <FaStar /> <span>4.9</span>
            </div>
          </div>
          <div className="order-price">
            <span className="qty">x2</span>
            <span className="price">$30</span>
          </div>
        </div>

        {/* Thank You Text */}
        <p className="thank-you">
          Thank you for choosing <span className="brand">GreenGenie</span>. Your order has been
          received and is on its way to you.
        </p>

        {/* Sprout Image */}
        <img src={sprout} alt="Sprout" className="sprout-img" />
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <div className="nav-item active">
          <FaHome />
          <span>Home</span>
        </div>
        <div className="nav-item">
          <FaHeart />
          <span>Wishlist</span>
        </div>
        <div className="nav-item">
          <FaShoppingCart />
          <span>Cart</span>
        </div>
        <div className="nav-item">
          <FaUser />
          <span>Profile</span>
        </div>
      </div>
    </div>
  );
};

export default OrderPlaced;
