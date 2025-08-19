// src/Pages/NavBar.jsx
import React from "react";
import "./NavBar.css";
import {
  FaUser,
  FaHeart,
  FaHome,
  FaLeaf,
  FaCrown,
  FaBell,
  FaBars,
} from "react-icons/fa";
import logo from "/greengenie logo.jpeg";

const NavBar = () => {
  return (
    <div className="nav-page">
      {/* Header with vertically aligned logo + text */}
      <div className="nav-header">
        <FaBars className="nav-icon" /> {/* Moved to left */}
        <div className="nav-logo">
          <img src={logo} alt="GreenGenie Logo" className="logo-img" />
          <span className="logo-text">GreenGenie</span>
        </div>
        <FaBell className="nav-icon" /> {/* Moved to right */}
      </div>

      {/* Navigation Cards */}
      <div className="nav-body">
        <div className="nav-card">
          <FaHome className="nav-card-icon" />
          <p>Home</p>
        </div>
        <div className="nav-card">
          <FaLeaf className="nav-card-icon" />
          <p>Recommendations</p>
        </div>
        <div className="nav-card">
          <FaHeart className="nav-card-icon" />
          <p>Wishlist</p>
        </div>
        <div className="nav-card">
          <FaUser className="nav-card-icon" />
          <p>My Account</p>
        </div>
        <div className="nav-card">
          <FaCrown className="nav-card-icon" />
          <p>Premium</p>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="bottom-nav">
        <FaHome className="bottom-icon" />
        <FaLeaf className="bottom-icon" />
        <FaHeart className="bottom-icon" />
        <FaUser className="bottom-icon" />
      </div>
    </div>
  );
};

export default NavBar;
