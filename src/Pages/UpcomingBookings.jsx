import React from "react";
import "./UpcomingBookings.css";
import { FaArrowLeft } from "react-icons/fa";

const upcomingBookings = [
  {
    id: 1,
    name: "Omar Abdullah",
    location: "Jumeirah Beach, Dubai",
    date: "20 Aug 2025",
    time: "4:00 PM",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115410.31451885784!2d55.237172923235955!3d25.26543106120788!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5cccc32705f7%3Abd91b153f09e398!2sJumeirah%20Beach!5e0!3m2!1sen!2sae!4v1697568330000!5m2!1sen!2sae",
  },
  {
    id: 2,
    name: "Fatima Noor",
    location: "Downtown Dubai",
    date: "21 Aug 2025",
    time: "2:30 PM",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14438.157598545043!2d55.2891125!3d25.2525774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43497b27af1b%3A0x7d1a7f3d6c02a9c!2sDowntown%20Dubai!5e0!3m2!1sen!2sae!4v1697568420000!5m2!1sen!2sae",
  },
  {
    id: 3,
    name: "Ali Hassan",
    location: "Palm Jumeirah, Dubai",
    date: "22 Aug 2025",
    time: "6:00 PM",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115408.38714440148!2d55.26855696946963!3d25.27724694987247!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5c8a00000001%3A0xdeadbeefcafefeed!2sPalm%20Jumeirah!5e0!3m2!1sen!2sae!4v1697568500000!5m2!1sen!2sae",
  },
];

const UpcomingBookings = () => {
  return (
    <div className="upcoming-page">
      {/* Top Bar */}
      <header className="upcoming-header">
        <button className="back-btn">
          <FaArrowLeft />
        </button>
        <h1 className="header-title">Upcoming Bookings</h1>
      </header>

      {/* Booking Cards */}
      <div className="upcoming-list">
        {upcomingBookings.map((booking) => (
          <div className="booking-card" key={booking.id}>
            {/* Map Section */}
            <div className="booking-map-wrapper">
              <iframe
                src={booking.mapEmbed}
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="booking-map"
                title={booking.location}
              ></iframe>
            </div>

            {/* Details */}
            <div className="booking-details">
              <h2 className="customer-name">{booking.name}</h2>
              <p className="customer-location">{booking.location}</p>
              <p className="booking-datetime">
                📅 {booking.date} • ⏰ {booking.time}
              </p>
            </div>

            {/* Actions */}
            <div className="booking-actions">
              <button className="btn start">Start</button>
              <button className="btn cancel">Cancel</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingBookings;
