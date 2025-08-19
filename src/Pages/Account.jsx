import React from "react";
import "./Account.css";
import {
  FaBars,
  FaBell,
  FaChevronRight,
  FaUserEdit,
  FaHeart,
  FaHome,
  FaUser,
  FaSeedling,
} from "react-icons/fa";

const Account = () => {
  return (
    <div className="account-page">
      {/* Top Bar */}
      <div className="top-bar">
        <FaBell className="bell-icon" />
        <div className="top-logo-column">
          <img
            src="/greengenie logo.jpeg"
            alt="logo"
            className="logo-img"
          />
          <span className="logo-text">GreenGenie</span>
        </div>
        <FaBars className="menu-icon" />
      </div>

      {/* Profile Section */}
      <div className="profile-section">
        <div className="avatar-circle">A</div>
        <div className="profile-info">
          <h3>Abhishek Yerunkar</h3>
          <p>abhishek@123.com</p>
          <button className="edit-btn">
            <FaUserEdit style={{ marginRight: "6px" }} /> Edit Profile
          </button>
        </div>
      </div>

      {/* Account Options */}
      <div className="account-options">
        <div className="option">
          <span>My Orders</span>
          <FaChevronRight />
        </div>
        <div className="option">
          <span>My Wishlist</span>
          <FaChevronRight />
        </div>
        <div className="option">
          <span>Payment Methods</span>
          <FaChevronRight />
        </div>
        <div className="option">
          <span>Notifications</span>
          <FaChevronRight />
        </div>
        <div className="option">
          <span>Settings</span>
          <FaChevronRight />
        </div>
        <div className="option">
          <span>Help & Support</span>
          <FaChevronRight />
        </div>
        <div className="option">
          <span>Logout</span>
          <FaChevronRight />
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <FaHome className="nav-icon" />
        <FaHeart className="nav-icon" />
        <FaSeedling className="nav-icon" />
        <FaUser className="nav-icon active" />
      </div>
    </div>
  );
};

export default Account;
