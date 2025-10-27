import React, { useEffect, useState } from "react";
import "./ViewTrainer.css"; 
import axios from "axios";

function ViewTrainers() {
  const [trainers, setTrainers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  // Load trainers from backend
  useEffect(() => {
    fetchTrainers();
  }, []);

  const fetchTrainers = async () => {
    try {
      const res = await axios.get("http://localhost:8084/Trainer/all");
      setTrainers(res.data);
    } catch (err) {
      console.error("Error fetching trainers:", err);
      alert("Failed to load trainers");
    }
  };

  // Handle edit
  const handleEdit = (trainer) => {
    setEditingId(trainer.trId);
    setEditForm({ ...trainer });
  };

  // Handle delete
  const handleDelete = async (id) => {
    setTrainers((prev) => prev.filter((t) => t.trId !== id));
  };

  // Handle input changes while editing
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  // Save updates
  const handleSave = async () => {
    try {
      await axios.put(
        `http://localhost:8084/Trainer/update/${editingId}`,
        editForm
      );
      setTrainers(
        trainers.map((t) => (t.trId === editingId ? editForm : t))
      );
      setEditingId(null);
    } catch (err) {
      console.error("Error updating trainer", err);
      alert("Failed to update trainer");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({});
  };

  return (
    <div className="view-trainers">
      <div className="trainer-title">
        <p>VIEW TRAINERS</p>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Trainer ID</th>
              <th>Trainer Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Course</th>
              <th>Subject</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {trainers.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", padding: "20px" }}>
                  No trainers added yet
                </td>
              </tr>
            ) : (
              trainers.map((trainer) => (
                <tr key={trainer.trId}>
                  <td>{trainer.trId}</td>

                  {editingId === trainer.trId ? (
                    <>
                      <td>
                        <input
                          type="text"
                          name="trName"
                          value={editForm.trName}
                          onChange={handleChange}
                        />
                      </td>
                      <td>
                        <input
                          type="email"
                          name="email"
                          value={editForm.email}
                          onChange={handleChange}
                        />
                      </td>
                      <td>
                        <select
                          name="status"
                          value={editForm.status}
                          onChange={handleChange}
                        >
                          <option value="Active">Active</option>
                          <option value="Inactive">Inactive</option>
                        </select>
                      </td>
                      <td>
                        <select
                          name="course"
                          value={editForm.course}
                          onChange={handleChange}
                        >
                          <option value="Python Fullstack">Python Fullstack</option>
                          <option value="Java Fullstack">Java Fullstack</option>
                          <option value="Data Science">Data Science</option>
                        </select>
                      </td>
                      <td>
                        <select
                          name="subject"
                          value={editForm.subject}
                          onChange={handleChange}
                        >
                          <option value="MYSQL">MYSQL</option>
                          <option value="Frontend">Frontend</option>
                          <option value="Backend">Backend</option>
                        </select>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button onClick={handleSave}>Save</button>
                          <button onClick={handleCancel}>Cancel</button>
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{trainer.trName}</td>
                      <td>{trainer.email}</td>
                      <td>{trainer.status}</td>
                      <td>{trainer.course}</td>
                      <td>{trainer.subject}</td>
                      <td>
                        <div className="action-buttons">
                          <button onClick={() => handleEdit(trainer)}>Edit</button>
                          <button className="disabled" onClick={() => handleDelete(trainer.trId)} disabled title="Delete is disabled">Delete</button>
                        </div>
                      </td>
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

export default ViewTrainers;
