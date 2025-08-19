import React from "react";
import "./PlantioPage.css";
import { FaCog, FaTint } from "react-icons/fa";

const PlantioPage = () => {
  return (
    <div className="plantio-page">
      {/* Header */}
      <div className="plantio-header">
        <h2>
          New on <span>Plantio</span>
        </h2>
        <FaCog className="settings-icon" />
      </div>

      {/* Plant Card */}
      <div className="plant-card">
        <img src="/plantio.png" alt="Plant" className="plant-image" />

        <div className="plant-info">
          <p className="plant-description">
            This beautiful indoor plant is perfect for brightening up any space. 
            It requires minimal care and only occasional watering, making it a great 
            choice for both beginners and plant lovers. Keep it near natural light 
            to enjoy its fresh and lively look every day.
          </p>

          {/* Water Level */}
          <div className="plant-water">
            <span className="water-amount">150 ml</span>
            <button className="water-button">
              <FaTint className="drop-icon" /> WATER PLANT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantioPage;
