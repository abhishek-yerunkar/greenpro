import React from "react";
import "./RequestsPage.css";
import { FaUsers, FaSeedling, FaClipboardList } from "react-icons/fa";

const RequestsPage = () => {
  return (
    <div className="requests-page">
      {/* Header */}
      <header className="requests-header">
        <button className="back-btn">←</button>
        <h1 className="header-title">Requests</h1>
      </header>

      {/* Booking Requests Section */}
      <section className="requests-section">
        <h2 className="section-title">Bookings Requests</h2>
        <div className="metrics-grid">
          <div className="metric-card">
            <FaClipboardList className="metric-icon" />
            <p className="metric-title">Total Bookings</p>
            <div className="metric-actions">
              <button className="btn approve">Approve</button>
              <button className="btn decline">Decline</button>
            </div>
          </div>

          <div className="metric-card">
            <FaUsers className="metric-icon" />
            <p className="metric-title">Total Customers</p>
          </div>

          <div className="metric-card">
            <FaSeedling className="metric-icon" />
            <p className="metric-title">Total Gardeners</p>
          </div>
        </div>
      </section>

      {/* Gardener Requests Section */}
      <section className="requests-section">
        <div className="section-header">
          <h2 className="section-title">Gardener Requests</h2>
          <button className="see-all">See all</button>
        </div>

        <div className="gardener-card">
          <div className="gardener-info">
            <h3 className="gardener-name">Saif Ahmed</h3>
            <p className="gardener-detail">Edit Request • Decorative Service</p>
            <p className="gardener-time">Mon, Oct 15 • 06:00 PM</p>
          </div>
        </div>

        <div className="gardener-card">
          <div className="gardener-info">
            <h3 className="gardener-name">Saif Ahmed</h3>
            <p className="gardener-detail">Upload Request • Decorative Service</p>
            <p className="gardener-time">Mon, Oct 15 • 06:00 PM</p>
          </div>
          <div className="gardener-image">
            <img
              src="/sprout.png"
              alt="Plant request"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default RequestsPage;
