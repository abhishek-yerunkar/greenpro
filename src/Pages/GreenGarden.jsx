import React, { useState } from "react";
import "./GreenGarden.css";

const GreenGarden = () => {
  // Image list for carousel
  const images = [
    { id: 1, src: "/sample.jpg", alt: "Green Garden Activity 1" },
    { id: 2, src: "/sample2.jpeg", alt: "Green Garden Activity 2" },
    { id: 3, src: "/sample3.jpeg", alt: "Green Garden Activity 3" },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  // Change image when dot clicked
  const handleDotClick = (index) => {
    setActiveIndex(index);
  };

  return (
    <div className="green-container">
      {/* Header with Icon + Title */}
      <div className="header-card">
        <img src="/grlogo.jpg" alt="Plant" className="plant-icon" />
        <div className="header-text">
          <h2>Green Garden</h2>
          <p>Go Green</p>
          <p>Sidoarjo</p>
        </div>
      </div>

      {/* Image Carousel */}
      <div className="image-card">
        <img
          src={images[activeIndex].src}
          alt={images[activeIndex].alt}
          className="main-img"
        />
      </div>

      {/* Pagination Dots */}
      <div className="pagination">
        {images.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === activeIndex ? "active" : ""}`}
            onClick={() => handleDotClick(index)}
          ></span>
        ))}
      </div>

      {/* Description */}
      <div className="description-section">
        <h3>Description</h3>
        <p>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry’s standard dummy text ever
          since the 1500s. It has survived not only five centuries but also the
          leap into electronic typesetting.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="button-group">
        <button className="btn-masuk">Masuk</button>
        <button className="btn-daftar">Daftar</button>
      </div>
    </div>
  );
};

export default GreenGarden;
