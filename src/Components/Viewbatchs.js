import React, { useEffect, useState } from "react";
import "./ViewBatch.css";
import axios from "axios";

function ViewBatch() {
  const [batches, setBatches] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  // Load batches
  useEffect(() => {
    fetchBatches();
  }, []);

  const fetchBatches = async () => {
    try {
      const res = await axios.get("http://localhost:8084/Batch/all");
      setBatches(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Error fetching batches:", err);
      alert("Failed to load batches");
    }
  };

  // Input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="view-batches fade-in">
      <div className="title">
        <p>VIEW BATCHES</p>
      </div>

      <div className="view-table-container">
        <table>
          <thead>
            <tr>
              <th>Batch Name</th>
              <th>Trainer ID</th>
              <th>Course</th>
              <th>Subject</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Start Time</th>
              <th>End Time</th>
            </tr>
          </thead>
          <tbody>
            {batches.length === 0 ? (
              <tr>
                <td colSpan="9" className="no-data">
                  No batches added yet
                </td>
              </tr>
            ) : (
              batches.map((batch) => (
                <tr key={batch.btId}>
                  {editingId === batch.btId ? (
                    <>
                      <td>
                        <input
                          type="text"
                          name="btName"
                          value={editForm.btName || ""}
                          onChange={handleChange}
                        />
                      </td>
                      <td>{batch.trainer?.trId || "N/A"}</td>
                      <td>{batch.trainer?.course || "N/A"}</td>
                      <td>{batch.trainer?.subject || "N/A"}</td>
                      <td>
                        <input
                          type="date"
                          name="stDate"
                          value={editForm.stDate || ""}
                          onChange={handleChange}
                        />
                      </td>
                      <td>
                        <input
                          type="date"
                          name="enDate"
                          value={editForm.enDate || ""}
                          onChange={handleChange}
                        />
                      </td>
                      <td>
                        <input
                          type="time"
                          name="stTime"
                          value={editForm.stTime || ""}
                          onChange={handleChange}
                        />
                      </td>
                      <td>
                        <input
                          type="time"
                          name="enTime"
                          value={editForm.enTime || ""}
                          onChange={handleChange}
                        />
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{batch.btName}</td>
                      <td>{batch.trainer?.trId || "N/A"}</td>
                      <td>{batch.trainer?.course || "N/A"}</td>
                      <td>{batch.trainer?.subject || "N/A"}</td>
                      <td>{batch.stDate}</td>
                      <td>{batch.enDate}</td>
                      <td>{batch.stTime}</td>
                      <td>{batch.enTime}</td>
                    </>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ViewBatch;
