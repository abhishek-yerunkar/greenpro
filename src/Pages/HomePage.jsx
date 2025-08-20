import React from "react";
import "./HomePage.css";
import { FaBars, FaBell, FaStar, FaHome, FaShoppingCart, FaHeart, FaUser } from "react-icons/fa";

// Updated plant data with prices, ratings + descriptions
const plants = [
  { 
    id: 1, 
    name: "Aloe Vera", 
    img: "/aloevera.jpg", 
    price: "$15", 
    rating: 4.5, 
    description: "Aloe Vera is known for its healing properties and is perfect for bright indoor spaces." 
  },
  { 
    id: 2, 
    name: "Snake Plant", 
    img: "/snake.jpeg", 
    price: "$22", 
    rating: 4.8, 
    description: "A low-maintenance plant that purifies air and thrives even in low light." 
  },
  { 
    id: 3, 
    name: "Monstera", 
    img: "/monstera.png", 
    price: "$35", 
    rating: 4.7, 
    description: "A trendy indoor plant with iconic split leaves, adds tropical vibes to any room." 
  },
  { 
    id: 5, 
    name: "Peace Lily", 
    img: "/peace.jpg", 
    price: "$18", 
    rating: 4.6, 
    description: "Elegant white flowers that bloom indoors while improving air quality." 
  },
];

const HomePage = () => {
  return (
    <div className="home-page">
      {/* Header */}
      <header className="header-row">
        <FaBars className="header-icon" />
        <div className="header-logo">GreenGenie</div>
        <FaBell className="header-icon" />
      </header>

      {/* Main Banner */}
      <section className="main-banner">
        <img src="/plants.jpg" alt="Banner" className="banner-image" />
        <div className="banner-overlay">
          <h2>Bring Life to Your Home</h2>
          <p>Fresh plants, delivered to your door</p>
        </div>
      </section>

      {/* Just Dropped Section */}
      <section className="section">
        <h3 className="section-title">Just Dropped</h3>
        <div className="plant-cards-container">
          {plants.map((plant) => (
            <div className="plant-card" key={plant.id}>
              {/* Plant image */}
              <img src={plant.img} alt={plant.name} className="plant-image" />

              {/* Overlay badge */}
              <div className="plant-overlay">{plant.name}</div>

              {/* Plant info */}
              <div className="plant-info">
                <div className="plant-name">{plant.name}</div>
                <div className="plant-price">{plant.price}</div>
                <div className="plant-rating">
                  <FaStar /> {plant.rating}
                </div>
                <p className="plant-description">{plant.description}</p>
                <div className="add-to-cart-btn">Add to Cart</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <FaHome className="nav-icon active" />
        <FaHeart className="nav-icon" />
        <FaShoppingCart className="nav-icon" />
        <FaUser className="nav-icon" />
      </nav>
    </div>
  );
};

export default HomePage;
