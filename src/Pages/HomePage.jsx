// src/Pages/HomePage.jsx
import React, { useEffect } from "react";
import "./HomePage.css";
import {
  FaBars,
  FaBell,
  FaHome,
  FaCrown,
  FaHeart,
  FaUser,
} from "react-icons/fa";

const HomePage = () => {
  useEffect(() => {
    // Auto-scroll main banner
    const slider = document.getElementById("slider");
    if (!slider) return;

    let scrollAmount = 0;
    const scrollStep = 150;
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    const autoScroll = setInterval(() => {
      if (scrollAmount >= maxScroll) {
        slider.scrollTo({ left: 0, behavior: "smooth" });
        scrollAmount = 0;
      } else {
        slider.scrollBy({ left: scrollStep, behavior: "smooth" });
        scrollAmount += scrollStep;
      }
    }, 3000);

    return () => clearInterval(autoScroll);
  }, []);

  // 👇 Drag to scroll for Just Dropped section
  useEffect(() => {
    const slider = document.getElementById("scroll-container");
    let isDown = false;
    let startX;
    let scrollLeft;

    if (!slider) return;

    const handleMouseDown = (e) => {
      isDown = true;
      slider.classList.add("active");
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    };

    const handleMouseLeave = () => {
      isDown = false;
      slider.classList.remove("active");
    };

    const handleMouseUp = () => {
      isDown = false;
      slider.classList.remove("active");
    };

    const handleMouseMove = (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 1.5;
      slider.scrollLeft = scrollLeft - walk;
    };

    slider.addEventListener("mousedown", handleMouseDown);
    slider.addEventListener("mouseleave", handleMouseLeave);
    slider.addEventListener("mouseup", handleMouseUp);
    slider.addEventListener("mousemove", handleMouseMove);

    return () => {
      slider.removeEventListener("mousedown", handleMouseDown);
      slider.removeEventListener("mouseleave", handleMouseLeave);
      slider.removeEventListener("mouseup", handleMouseUp);
      slider.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const plantCards = [
    {
      src: "/HOME1 (2).jpg",
      alt: "Indoor Fern - Dose Media",
      label: "Dose Media",
    },
    {
      src: "/HOME1 (3).jpg",
      alt: "Succulent Pot - Scott Webb",
      label: "Scott Webb",
    },
    {
      src: "/HOME1 (4).jpg",
      alt: "Hanging Plant - Mong Bui",
      label: "Mong Bui",
    },
    {
      src: "/small cactus.jpeg",
      alt: "Small Cactus - Urban",
      label: "Urban Green",
    },
    {
      src: "/mini bonsai.jpg",
      alt: "Mini Bonsai",
      label: "Mini Bonsai",
    },
  ];

  return (
    <div className="home-page">
      {/* Header */}
      <header className="header-row">
        <FaBars className="header-icon" title="Menu" />
        <div className="logo-block">
          <img
            src="/greengenie logo.jpeg"
            alt="Green Genie Logo"
            className="header-logo"
          />
          <span className="logo-text">Green Genie</span>
        </div>
        <FaBell className="header-icon" title="Notifications" />
      </header>

      {/* Page Heading */}
      <h2 className="heading">New & Popular</h2>

      {/* Banner */}
      <section className="main-banner">
        <img
          src="/Plant.jpg"
          alt="Featured Plant Banner"
          className="banner-img"
        />
        <div className="banner-overlay" />
        <div className="banner-caption">
          <p className="new-in">New In</p>
          <h3 className="overlay-heading">
            Nike SB Janoski QS Turbo Green Tie Dye Skate Shoes
          </h3>
        </div>
      </section>

      {/* Just Dropped */}
      <section className="just-dropped">
        <h4>Just Dropped</h4>
        <div className="plant-scroll" id="scroll-container">
          {plantCards.map((plant, index) => (
            <div className="plant-card" key={index}>
              <img src={plant.src} alt={plant.alt} className="plant-img" />
              <div className="plant-label">{plant.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <FaHome title="Home" />
        <FaCrown title="Premium" />
        <FaHeart title="Favorites" />
        <FaUser title="Profile" />
      </nav>
    </div>
  );
};

export default HomePage;
