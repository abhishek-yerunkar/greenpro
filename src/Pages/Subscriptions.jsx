// src/Pages/Subscriptions.jsx

import React, { useState } from "react";
import "./Subscriptions.css";
import {
  FaBars,
  FaBell,
  FaHome,
  FaHeart,
  FaUser,
  FaSeedling,
} from "react-icons/fa";

const Subscriptions = () => {
  const [protein, setProtein] = useState(90);
  const [carbs, setCarbs] = useState(65);
  const [fat, setFat] = useState(40);

  return (
    <div className="subscriptions-page">
      {/* Top Bar */}
      <div className="top-bar">
        {/* Swapped FaBars (left) and FaBell (right) */}
        <FaBars className="icon-left" />

        <div className="app-title">
          <img src="/greengenie logo.jpeg" alt="Logo" className="app-logo" />
          GreenGenie
        </div>

        <FaBell className="icon-right" />
      </div>

      {/* Nutritional Summary */}
      <div className="nutritional-summary">
        <div className="section-title">Plant Nutrients</div>
        <div className="weight">Your plant needs 300g nutrients</div>

        <div className="graph-placeholder">
          <img src="/graph.png" alt="Graph" />
        </div>

        <div className="macros-section">
          {/* Protein */}
          <div className="macro">
            <p>Protein</p>
            <input
              type="range"
              min="0"
              max="100"
              value={protein}
              onChange={(e) => setProtein(Number(e.target.value))}
            />
            <div className="bar-container">
              <div
                className="bar protein"
                style={{ width: `${protein}%` }}
              ></div>
            </div>
            <div className="total">{protein}g</div>
          </div>

          {/* Carbs */}
          <div className="macro">
            <p>Carbs</p>
            <input
              type="range"
              min="0"
              max="100"
              value={carbs}
              onChange={(e) => setCarbs(Number(e.target.value))}
            />
            <div className="bar-container">
              <div
                className="bar carbs"
                style={{ width: `${carbs}%` }}
              ></div>
            </div>
            <div className="total">{carbs}g</div>
          </div>

          {/* Fat */}
          <div className="macro">
            <p>Fat</p>
            <input
              type="range"
              min="0"
              max="100"
              value={fat}
              onChange={(e) => setFat(Number(e.target.value))}
            />
            <div className="bar-container">
              <div
                className="bar fat"
                style={{ width: `${fat}%` }}
              ></div>
            </div>
            <div className="total">{fat}g</div>
          </div>
        </div>
      </div>

      {/* Continue Button */}
      <div className="continue-button">
        <button>Continue</button>
      </div>

      {/* Bottom Navigation Bar */}
      <div className="bottom-nav">
        <FaHome />
        <FaHeart />
        <FaSeedling />
        <FaUser />
      </div>
    </div>
  );
};

export default Subscriptions;
 