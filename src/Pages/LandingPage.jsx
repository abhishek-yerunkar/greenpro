// src/Pages/LandingPage.jsx

import React from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

const LandingPage = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate("/signup");
  };

  return (
    <div className="landing-page">
      <div className="overlay">
        <div className="content">
          <h1>GreenGenie</h1>
          <p>Farm at your fingerprints</p>
        </div>
        <button className="get-started" onClick={handleStart}>
          Get Started
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
