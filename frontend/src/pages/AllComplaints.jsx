import { useEffect, useState } from "react";
import {
  getComplaints,
  updateComplaint,
  deleteComplaint,
} from "../service/ComplaintApi.js";
import { useAuth } from "../context/AuthContext.jsx";
import socket from "../service/socket.js";

// All Complaints table page with Edit, Delete, and attachment display
function AllComplaints() {
  const { user } = useAuth();
  const canEdit = user?.role === "Worker" || user?.role === "Admin";
  const canDelete = user?.role === "Admin";
  const [complaints, setComplaints] = useState([]);
  const [editId, setEditId] = useState(null);
  const [complaint, setComplaint] = useState("");
  const [complaintType, setComplaintType] = useState("Road");
  const [status, setStatus] = useState("Pending");
  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchComplaints = async () => {
    try {
      const data = await getComplaints();
      setComplaints(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchComplaints();

    const handleCreated = (newItem) => {
      setComplaints((prev) => [newItem, ...prev.filter((c) => c._id !== newItem._id)]);
    };

    const handleUpdated = (updatedItem) => {
      setComplaints((prev) =>
        prev.map((c) => (c._id === updatedItem._id ? updatedItem : c))
      );
    };

    const handleDeleted = ({ id }) => {
      setComplaints((prev) => prev.filter((c) => c._id !== id));
    };

    socket.on("complaint:created", handleCreated);
    socket.on("complaint:updated", handleUpdated);
    socket.on("complaint:deleted", handleDeleted);

    return () => {
      socket.off("complaint:created", handleCreated);
      socket.off("complaint:updated", handleUpdated);
      socket.off("complaint:deleted", handleDeleted);
    };
  }, []);

  const startEdit = (item) => {
    setEditId(item._id);
    setComplaint(item.complaint);
    setComplaintType(item.complaintType);
    setStatus(item.status);
    setImageFile(null);
    setMessage("");
    setError("");
  };

  const cancelEdit = () => {
    setEditId(null);
    setComplaint("");
    setComplaintType("Road");
    setStatus("Pending");
    setImageFile(null);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (complaint.trim().length < 5) {
      setError("Complaint must be at least 5 characters");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("complaint", complaint.trim());
      formData.append("complaintType", complaintType);
      formData.append("status", status);
      if (imageFile) {
        formData.append("image", imageFile);
      }

      const res = await updateComplaint(editId, formData);
      setMessage(res.message || "Complaint updated successfully");
      cancelEdit();
      fetchComplaints();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    setMessage("");
    setError("");

    try {
      const res = await deleteComplaint(id);
      setMessage(res.message || "Complaint deleted successfully");
      if (editId === id) {
        cancelEdit();
      }
      fetchComplaints();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2>All Complaints</h2>

      {message && <p className="success-text">{message}</p>}
      {error && <p className="error-text">{error}</p>}

      {/* Simple inline Edit Form shown when editing a complaint */}
      {editId && (
        <form onSubmit={handleUpdate} style={{ marginBottom: "20px" }}>
          <h3>Edit Complaint</h3>
          <div className="form-group">
            <label>Complaint</label>
            <input
              type="text"
              value={complaint}
              onChange={(e) => setComplaint(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Type</label>
            <select
              value={complaintType}
              onChange={(e) => setComplaintType(e.target.value)}
            >
              <option value="Road">Road</option>
              <option value="Water">Water</option>
              <option value="Electricity">Electricity</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          <div className="form-group">
            <label>Replace Image (Optional)</label>
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.webp"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            />
          </div>

          <button type="submit">Update Complaint</button>
          <button
            type="button"
            onClick={cancelEdit}
            style={{ marginLeft: "8px" }}
          >
            Cancel
          </button>
        </form>
      )}

      {/* Complaints Table */}
      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>No</th>
            <th>Complaint</th>
            <th>Type</th>
            <th>Status</th>
            <th>Attachment</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {complaints.length === 0 ? (
            <tr>
              <td colSpan="6">No complaints found</td>
            </tr>
          ) : (
            complaints.map((item, index) => (
              <tr key={item._id}>
                <td>{index + 1}</td>
                <td>{item.complaint}</td>
                <td>{item.complaintType}</td>
                <td>{item.status}</td>
                <td>
                  {item.attachmentUrl ? (
                    <div>
                      <img
                        src={item.attachmentUrl}
                        alt="Attachment"
                        className="thumbnail"
                      />
                      <a
                        href={item.attachmentUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View
                      </a>
                    </div>
                  ) : (
                    "None"
                  )}
                </td>
                <td>
                  {canEdit && (
                    <button type="button" onClick={() => startEdit(item)}>
                      Edit
                    </button>
                  )}
                  {canDelete && (
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      style={{ marginLeft: "6px" }}
                    >
                      Delete
                    </button>
                  )}
                  {!canEdit && !canDelete && "-"}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AllComplaints;
