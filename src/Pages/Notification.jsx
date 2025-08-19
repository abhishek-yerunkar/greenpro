import React from "react";
import {
  FaArrowLeft,
  FaBell,
  FaLeaf,
  FaTruck,
  FaBoxOpen,
  FaSmile,
  FaUser,
  FaHome,
  FaHeart,
  FaShoppingCart,
  FaSeedling,
} from "react-icons/fa";
import "./Notification.css";

const Notification = () => {
  const notifications = [
    { icon: <FaBoxOpen />, text: "Order #4562 Placed", time: "1 hour ago" },
    { icon: <FaTruck />, text: "Order #4561 arriving today", time: "3 hours ago" },
    { icon: <FaBoxOpen />, text: "Order #4560 received", time: "Yesterday" },
    { icon: <FaLeaf />, text: "Monstera Adansonii looks healthy", time: "Yesterday" },
    { icon: <FaSmile />, text: "Joyful Booking History", time: "Today" },
  ];

  return (
    <div className="notification-page">
      {/* Top Bar */}
      <header className="top-bar">
        <button className="back-btn" aria-label="Go back">
          <FaArrowLeft />
        </button>
        <h1 className="logo-text">GreenGenie</h1>
        <button className="bell-btn" aria-label="Notifications">
          <FaBell className="bell-icon" />
        </button>
      </header>

      {/* Notifications List */}
      <main className="notifications-list">
        {notifications.map((n, index) => (
          <div className="notification-card" key={index}>
            <div className="icon-circle">{n.icon}</div>
            <div className="notification-text">
              <p className="message">{n.text}</p>
              <span className="time">{n.time}</span>
            </div>
            <span className="status-dot"></span>
          </div>
        ))}
      </main>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <FaHome title="Home" />
        <FaHeart title="Favorites" />
        <FaShoppingCart title="Cart" />
        <FaSeedling title="Plants" />
        <FaUser title="Profile" />
      </nav>
    </div>
  );
};

export default Notification;
