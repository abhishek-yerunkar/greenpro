import React, { useState } from "react";
import "./ComplaintPage.css";
import { FaExclamationCircle, FaCheckCircle, FaClock, FaSearch, FaPlus } from "react-icons/fa";

// Dummy complaint data
const initialComplaints = [
  {
    id: 1,
    title: "Water Leakage in Garden Area",
    description: "Reported continuous leakage near the fountain.",
    date: "2025-08-20",
    status: "Pending",
  },
  {
    id: 2,
    title: "Soil Quality Issue",
    description: "Customer reported poor soil quality in delivered plants.",
    date: "2025-08-18",
    status: "In Progress",
  },
  {
    id: 3,
    title: "Late Delivery",
    description: "Complaint about delivery delay of plant subscription box.",
    date: "2025-08-15",
    status: "Resolved",
  },
];

// Badge renderer
const StatusBadge = ({ status }) => {
  let badgeClass = "status-badge";
  let icon = <FaClock />;

  if (status === "Pending") {
    badgeClass += " pending";
    icon = <FaExclamationCircle />;
  } else if (status === "In Progress") {
    badgeClass += " progress";
    icon = <FaClock />;
  } else if (status === "Resolved") {
    badgeClass += " resolved";
    icon = <FaCheckCircle />;
  }

  return (
    <span className={badgeClass}>
      {icon} {status}
    </span>
  );
};

const ComplaintCard = ({ title, description, date, status }) => (
  <div className="complaint-card">
    <div className="complaint-header">
      <h3>{title}</h3>
      <StatusBadge status={status} />
    </div>
    <p className="complaint-description">{description}</p>
    <div className="complaint-footer">
      <span className="complaint-date">📅 {date}</span>
    </div>
  </div>
);

const ComplaintPage = () => {
  const [complaints, setComplaints] = useState(initialComplaints);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [newComplaint, setNewComplaint] = useState({
    title: "",
    description: "",
    status: "Pending",
  });

  // Filtering complaints
  const filteredComplaints = complaints.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.status.toLowerCase().includes(search.toLowerCase())
  );

  // Stats
  const stats = {
    pending: complaints.filter((c) => c.status === "Pending").length,
    progress: complaints.filter((c) => c.status === "In Progress").length,
    resolved: complaints.filter((c) => c.status === "Resolved").length,
  };

  // Handle new complaint submission
  const handleAddComplaint = (e) => {
    e.preventDefault();
    const newEntry = {
      id: complaints.length + 1,
      title: newComplaint.title,
      description: newComplaint.description,
      date: new Date().toISOString().split("T")[0],
      status: newComplaint.status,
    };
    setComplaints([newEntry, ...complaints]);
    setNewComplaint({ title: "", description: "", status: "Pending" });
    setShowForm(false);
  };

  return (
    <div className="complaint-page">
      {/* Header */}
      <header className="complaint-header-bar">
        <h1>Complaints</h1>
        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          <FaPlus /> New Complaint
        </button>
      </header>

      {/* Stats */}
      <div className="complaint-stats">
        <span>Pending: {stats.pending}</span>
        <span>In Progress: {stats.progress}</span>
        <span>Resolved: {stats.resolved}</span>
      </div>

      {/* Search Bar */}
      <div className="search-bar">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search complaints..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* New Complaint Form */}
      {showForm && (
        <form className="complaint-form" onSubmit={handleAddComplaint}>
          <input
            type="text"
            placeholder="Complaint title"
            value={newComplaint.title}
            onChange={(e) =>
              setNewComplaint({ ...newComplaint, title: e.target.value })
            }
            required
          />
          <textarea
            placeholder="Complaint description"
            value={newComplaint.description}
            onChange={(e) =>
              setNewComplaint({ ...newComplaint, description: e.target.value })
            }
            required
          />
          <select
            value={newComplaint.status}
            onChange={(e) =>
              setNewComplaint({ ...newComplaint, status: e.target.value })
            }
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>
      )}

      {/* Complaint List */}
      <div className="complaints-list">
        {filteredComplaints.length > 0 ? (
          filteredComplaints.map((c) => <ComplaintCard key={c.id} {...c} />)
        ) : (
          <p className="no-complaints">No complaints found 🚫</p>
        )}
      </div>
    </div>
  );
};

export default ComplaintPage;
