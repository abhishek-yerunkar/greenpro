import React from "react";
import {
  FaHome,
  FaHeart,
  FaShoppingCart,
  FaUser,
  FaBars,
  FaBell,
  FaCheckCircle,
  FaHourglassHalf,
  FaPlayCircle,
  FaTimesCircle,
} from "react-icons/fa";
import "./TotalBookings.css";
import logo from "/greengenie logo.jpeg";

const TotalBookings = () => {
  const customers = [
    { id: 1, name: "Rahul Sharma", email: "rahul.sharma@example.com", phone: "+91 9876543210", date: "Aug 12, 2025", status: "Completed", plan: "Premium", amount: 2999, avatar: "/avatars/user1.jpg" },
    { id: 2, name: "Priya Desai", email: "priya.desai@example.com", phone: "+91 9123456780", date: "Aug 10, 2025", status: "Pending", plan: "Standard", amount: 1499, avatar: "/avatars/user2.jpg" },
    { id: 3, name: "Amit Verma", email: "amit.verma@example.com", phone: "+91 9988776655", date: "Aug 8, 2025", status: "Active", plan: "Premium", amount: 2999, avatar: "/avatars/user3.jpg" },
    { id: 4, name: "Sneha Kapoor", email: "sneha.kapoor@example.com", phone: "+91 9012345678", date: "Aug 7, 2025", status: "Cancelled", plan: "Basic", amount: 999, avatar: "/avatars/user4.jpg" },
    { id: 5, name: "Vikram Joshi", email: "vikram.joshi@example.com", phone: "+91 9123456789", date: "Aug 6, 2025", status: "Pending", plan: "Standard", amount: 1499, avatar: "/avatars/user5.jpg" },
  ];

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case "completed":
        return <FaCheckCircle className="status-icon completed" />;
      case "pending":
        return <FaHourglassHalf className="status-icon pending" />;
      case "active":
        return <FaPlayCircle className="status-icon active" />;
      case "cancelled":
        return <FaTimesCircle className="status-icon cancelled" />;
      default:
        return null;
    }
  };

  return (
    <div className="total-bookings-page">
      {/* Top Bar */}
      <div className="top-bar">
        <FaBell className="top-icon" />
        <div className="logo-container">
          <img src={logo} alt="GreenGenie Logo" className="logo" />
          <span className="app-name">GreenGenie</span>
        </div>
        <FaBars className="top-icon" />
      </div>

      {/* Page Title */}
      <h2 className="page-title">Total Customer Bookings</h2>

      {/* Customers List */}
      <div className="bookings-list">
        {customers.map((customer) => (
          <div className="booking-card" key={customer.id}>
            <div className="booking-avatar">
              <img src={customer.avatar} alt={customer.name} />
            </div>
            <div className="booking-details">
              <h3>{customer.name}</h3>
              <p>Email: {customer.email}</p>
              <p>Phone: {customer.phone}</p>
              <p className="booking-date">Booking Date: {customer.date}</p>
              <p className="booking-plan">Plan: {customer.plan}</p>
              <p className="booking-amount">Amount: ₹{customer.amount}</p>
              <p className={`status ${customer.status.toLowerCase()}`}>
                {getStatusIcon(customer.status)} {customer.status}
              </p>
            </div>
            <div className="booking-actions">
              <button className="view-btn">View Details</button>
              <button className="message-btn">Message</button>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <div className="nav-icon active">
          <FaHome />
          <span>Home</span>
        </div>
        <div className="nav-icon">
          <FaHeart />
          <span>Favorites</span>
        </div>
        <div className="nav-icon">
          <FaShoppingCart />
          <span>Cart</span>
        </div>
        <div className="nav-icon">
          <FaUser />
          <span>Account</span>
        </div>
      </nav>
    </div>
  );
};

export default TotalBookings;
