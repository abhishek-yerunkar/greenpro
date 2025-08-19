import React from "react";
import { FaArrowLeft, FaTint, FaRulerVertical, FaTemperatureHigh } from "react-icons/fa";
import "./Alex.css";

const Alex = () => {
  return (
    <div className="alex-page">
      {/* Top Bar */}
      <div className="alex-topbar">
        <button className="back-btn">
          <FaArrowLeft />
        </button>
      </div>

      {/* Plant Image */}
      <div className="alex-image">
        <img src="/alexandra.jpg" alt="Plant" />
      </div>

      {/* Content */}
      <div className="alex-content">
        <h2 className="alex-title">Alexandra</h2>
        <p className="alex-subtitle">Create an Aepod</p>

        <p className="alex-description">
          Alessia is a unique indoor plant designed to bring freshness and calmness into your space. 
It grows well in small pots and requires only minimal care. With its soothing green leaves 
and elegant style, it makes a perfect addition to homes, offices, or creative corners. 
Regular watering and indirect sunlight will keep the plant healthy and thriving, 
helping you create your own natural oasis.

        </p>

        {/* Metrics Section */}
        <div className="alex-metrics">
          <div className="metric-card">
            <FaTint className="metric-icon" />
            <span>Humidity</span>
            <p>50%</p>
          </div>
          <div className="metric-card">
            <FaRulerVertical className="metric-icon" />
            <span>Height</span>
            <p>7.3</p>
          </div>
          <div className="metric-card">
            <FaTemperatureHigh className="metric-icon" />
            <span>Temp</span>
            <p>23°C</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alex;
