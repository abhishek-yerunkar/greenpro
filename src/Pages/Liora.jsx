import React from "react";
import { FaHome, FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";
import "./Liora.css";

const Liora = () => {
  // Get today's date in YYYY.MM.DD format
  const today = new Date();
  const formattedDate = `${today.getFullYear()}.${String(
    today.getMonth() + 1
  ).padStart(2, "0")}.${String(today.getDate()).padStart(2, "0")}`;

  return (
    <div className="liora-page">
      {/* Plant Image */}
      <div className="liora-img-container">
        <img src="/alexa.jpg" alt="Plant" className="liora-img" />
      </div>

      {/* Content */}
      <div className="liora-content">
        {/* Header */}
        <div className="liora-header">
          <h2 className="liora-title">
            Even on Urban Excursions, Finding Mother Nature's Charms
          </h2>
          <div className="liora-author">
            <img src="/author.avif" alt="Author" className="liora-avatar" />
            <div>
              <p className="liora-author-name">Shylla Monic</p>
              <p className="liora-author-date">{formattedDate}</p>
            </div>
            <button className="liora-follow-btn">+ Follow</button>
          </div>
        </div>

        {/* Description */}
        <div className="liora-description">
          <h3>Description</h3>
          <p>
            Liora thrives as a reminder that nature can be found even in urban
            environments. With the right care and attention, it grows beautifully
            indoors, bringing freshness and calmness to any space. Maintain steady
            sunlight exposure, moderate watering, and a comfortable temperature to
            keep it healthy and vibrant.
          </p>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="liora-bottom-nav">
        <div className="nav-item">
          <FaHome size={20} />
          <span>Home</span>
        </div>
        <div className="nav-item">
          <FaHeart size={20} />
          <span>Favorites</span>
        </div>
        <div className="nav-item">
          <FaShoppingCart size={20} />
          <span>Cart</span>
        </div>
        <div className="nav-item">
          <FaUser size={20} />
          <span>Account</span>
        </div>
      </div>
    </div>
  );
};

export default Liora;
