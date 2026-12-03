import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getComplaints } from "../service/ComplaintApi.js";
import { getUsers } from "../service/UserApi.js";

// Home / Dashboard page showing simple counts
function Home() {
  const [complaints, setComplaints] = useState([]);
  const [usersCount, setUsersCount] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadSummary = async () => {
      try {
        const [complaintList, userList] = await Promise.all([
          getComplaints(),
          getUsers(),
        ]);
        setComplaints(complaintList);
        setUsersCount(userList.length);
      } catch (err) {
        setError(err.message);
      }
    };
    loadSummary();
  }, []);

  const pendingCount = complaints.filter((c) => c.status === "Pending").length;
  const inProgressCount = complaints.filter((c) => c.status === "In Progress").length;
  const resolvedCount = complaints.filter((c) => c.status === "Resolved").length;

  return (
    <div>
      <h2>Home / Dashboard</h2>
      <p>Welcome to the Complaint Management System.</p>

      {error && <p className="error-text">{error}</p>}

      <div className="stats-row">
        <div className="stat-box">
          <strong>Total Complaints</strong>
          <div>{complaints.length}</div>
        </div>
        <div className="stat-box">
          <strong>Pending</strong>
          <div>{pendingCount}</div>
        </div>
        <div className="stat-box">
          <strong>In Progress</strong>
          <div>{inProgressCount}</div>
        </div>
        <div className="stat-box">
          <strong>Resolved</strong>
          <div>{resolvedCount}</div>
        </div>
        <div className="stat-box">
          <strong>Total Users</strong>
          <div>{usersCount}</div>
        </div>
      </div>

      <div>
        <Link to="/add-complaint">Add New Complaint</Link> |{" "}
        <Link to="/complaints">View All Complaints</Link> |{" "}
        <Link to="/users">Manage Users</Link>
      </div>
    </div>
  );
}

export default Home;
