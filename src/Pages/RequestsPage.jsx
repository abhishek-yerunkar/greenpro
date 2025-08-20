import React, { useState } from "react";
import "./RequestsPage.css";
import {
  FaUsers,
  FaClipboardList,
  FaUserTie,
  FaMapMarkerAlt,
} from "react-icons/fa";

// =====================
// Reusable Components
// =====================
const RequestCard = ({ icon, title, count }) => (
  <div className="request-card">
    <div className="request-icon">{icon}</div>
    <div className="request-info">
      <h3>{title}</h3>
      <p>{count}</p>
    </div>
  </div>
);

const BookingCard = ({ name, service, date, time, status, upcoming }) => {
  // Format date/time
  const formatDateTime = (d, t) => `${new Date(d).toDateString()} | ${t}`;

  return (
    <div className="booking-card">
      <div className="booking-info">
        <h4>{name}</h4>
        <p>{service}</p>
        <small>{formatDateTime(date, time)}</small>
      </div>
      {upcoming ? (
        <div className="map-preview">
          <FaMapMarkerAlt />
        </div>
      ) : (
        <span className={`status-badge ${status?.toLowerCase()}`}>{status}</span>
      )}
    </div>
  );
};

// =====================
// Main Page Component
// =====================
const RequestsPage = () => {
  // State for gardener requests
  const [gardenerRequests, setGardenerRequests] = useState([
    { id: 1, name: "Gardener A", status: "Pending" },
    { id: 2, name: "Gardener B", status: "Approved" },
    { id: 3, name: "Gardener C", status: "Pending" },
  ]);

  // Dummy summary data
  const requestsData = [
    { id: 1, title: "Total Bookings", count: 120, icon: <FaClipboardList /> },
    { id: 2, title: "Customers", count: 80, icon: <FaUsers /> },
    { id: 3, title: "Gardeners", count: 40, icon: <FaUserTie /> },
  ];

  // Dummy completed bookings
  const completedBookings = [
    {
      id: 1,
      name: "John Doe",
      service: "Lawn Mowing",
      date: "2025-08-20",
      time: "10:00 AM",
      status: "Completed",
    },
    {
      id: 2,
      name: "Sarah Smith",
      service: "Tree Trimming",
      date: "2025-08-19",
      time: "3:30 PM",
      status: "Cancelled",
    },
  ];

  // Dummy upcoming bookings
  const upcomingBookings = [
    {
      id: 1,
      name: "Mike Johnson",
      service: "Garden Cleaning",
      date: "2025-08-22",
      time: "2:00 PM",
    },
    {
      id: 2,
      name: "Emma Wilson",
      service: "Flower Planting",
      date: "2025-08-23",
      time: "11:00 AM",
    },
  ];

  // =====================
  // Helper Functions
  // =====================

  const handleApprove = (id) => {
    setGardenerRequests((prev) =>
      prev.map((req) =>
        req.id === id ? { ...req, status: "Approved" } : req
      )
    );
  };

  const handleReject = (id) => {
    setGardenerRequests((prev) =>
      prev.map((req) =>
        req.id === id ? { ...req, status: "Rejected" } : req
      )
    );
  };

  // =====================
  // Render
  // =====================
  return (
    <div className="requests-page">
      {/* Header */}
      <header className="requests-header">
        <h1>Requests & Bookings</h1>
      </header>

      {/* Requests Section */}
      <section className="requests-section">
        <h2>Requests Overview</h2>
        <div className="requests-grid">
          {requestsData.map((req) => (
            <RequestCard
              key={req.id}
              icon={req.icon}
              title={req.title}
              count={req.count}
            />
          ))}
        </div>

        {/* Gardener Requests with Actions */}
        <div className="gardener-requests">
          <h3>Gardener Requests</h3>
          <ul>
            {gardenerRequests.map((req) => (
              <li key={req.id} className={`gardener-item ${req.status.toLowerCase()}`}>
                <span>
                  {req.name} - {req.status}
                </span>
                {req.status === "Pending" && (
                  <div className="actions">
                    <button onClick={() => handleApprove(req.id)}>Approve</button>
                    <button onClick={() => handleReject(req.id)}>Reject</button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Completed Bookings */}
      <section className="bookings-section">
        <h2>Completed Bookings</h2>
        {completedBookings.map((booking) => (
          <BookingCard key={booking.id} {...booking} />
        ))}
      </section>

      {/* Upcoming Bookings */}
      <section className="bookings-section">
        <h2>Upcoming Bookings</h2>
        {upcomingBookings.map((booking) => (
          <BookingCard key={booking.id} {...booking} upcoming />
        ))}
      </section>
    </div>
  );
};

export default RequestsPage;
