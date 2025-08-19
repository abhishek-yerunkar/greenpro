// src/Pages/Health.jsx
import React from "react";
import "./Health.css";
import {
  FaBars,
  FaBell,
  FaTint,
  FaLeaf,
  FaHome,
  FaHeart,
  FaUser,
  FaCrown,
  FaThermometerHalf,
  FaSun,
  FaWater
} from "react-icons/fa";

const Health = () => {
  return (
    <div className="health-page">
      <div className="top-bar">
        <FaBars className="icon" /> {/* Menu icon on left */}
        <div className="center-logo">
          <img src="/greengenie logo.jpeg" alt="GreenGenie Logo" className="logo-img" />
          <span className="logo-text">GreenGenie</span>
        </div>
        <FaBell className="icon" /> {/* Bell icon on right */}
      </div>

      <div className="plant-card monstera-card">
        <h2>Monstera</h2>
        <p className="type">Tropical Plant</p>
        <img src="/monstera.png" alt="Monstera" className="plant-img" />
        <div className="metrics">
          <p><FaTint /> Moisture: 70%</p>
          <p><FaThermometerHalf /> Temp: 24°C</p>
          <p><FaSun /> Light: Medium</p>
          <p><FaWater /> Water: Moderate</p>
        </div>
        
        <div className="status healthy">
          <FaLeaf /> Your plant is healthy
        </div>

        <div className="battery-bar green">
          <div className="fill" style={{ width: "80%" }}></div>
        </div>
        <p className="battery-label">Battery: 80%</p>
      </div>

      <div className="plant-card janda-card">
        <h2>Janda Bolong</h2>
        <p className="type">Rare Aroid</p>
        <img src="/jada.png" alt="Janda Bolong" className="plant-img" />
        <div className="metrics">
          <p><FaTint /> Moisture: 45%</p>
          <p><FaThermometerHalf /> Temp: 22°C</p>
          <p><FaSun /> Light: Low</p>
          <p><FaWater /> Water: Low</p>
        </div>
        
        <div className="status thirsty">
          <FaTint /> Your plant is thirsty
        </div>

        <div className="battery-bar orange">
          <div className="fill" style={{ width: "45%" }}></div>
        </div>
        <p className="battery-label">Battery: 45%</p>
      </div>

      <div className="bottom-nav">
        <FaHome className="nav-icon" />
        <FaHeart className="nav-icon" />
        <FaCrown className="nav-icon" />
        <FaUser className="nav-icon" />
      </div>
    </div>
  );
};

export default Health;
