import React, { useEffect, useState } from "react";
import "./ViewStudents.css";
import axios from "axios";

function ViewStudents() {
  const [students, setStudents] = useState([]);
  const [pendingStudents, setPendingStudents] = useState([]);
  const [showPending, setShowPending] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
   const storedAdmin = JSON.parse(localStorage.getItem("admin")) || {};
  const adminId = storedAdmin.admId || "—";

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:8084/Register/all");
      const approved = res.data.filter((s) => s.status === 1);
      const pending = res.data.filter((s) => s.status === 0);
      setStudents(approved);
      setPendingStudents(pending);
    } catch (err) {
      console.error("Error fetching students:", err);
      alert("Failed to load students");
    }
  };

  const handleEdit = (student) => {
    setEditingId(student.sNo);
    setEditForm({
      name: student.name,
      phone: student.phone,
      email: student.email,
      course: student.course,
      status: student.status,
      admin: student.admin ? student.admin.admId : "",
      trainer: student.trainer ? student.trainer.trId : "",
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      await axios.put(`http://localhost:8084/Register/update/${editingId}`, {
        ...editForm,
        admin: editForm.admin ? { admId: parseInt(editForm.admin) } : null,
        trainer: editForm.trainer ? { trId: parseInt(editForm.trainer) } : null,
      });
      alert("Student updated successfully!");
      fetchStudents();
      setEditingId(null);
    } catch (err) {
      console.error("Error updating student:", err);
      alert("Failed to update student");
    }
  };

  const handleDelete = async (id) => {
    setStudents((prev) => prev.filter((s) => s.sNo !== id));
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({});
  };

  // Approve student
  const handleAccept = async (student) => {
     const admin = JSON.parse(localStorage.getItem("admin"));
    try {
      const res = await axios.put(`http://localhost:8084/Register/approve/${student.sNo}/${admin.admId}`);
      alert(res.data);
      fetchStudents();
    } catch (err) {
      console.error("Error approving student", err);
      alert("Failed to approve student");
    }
  };

  // Decline student
  const handleDecline = async (student) => {
    try {
      const res = await axios.delete(`http://localhost:8084/Register/decline/${student.sNo}`);
      alert(res.data);
      fetchStudents();
    } catch (err) {
      console.error("Error deleting student:", err);
      alert("Failed to delete student");
    }
  };

  return (
    <div className="view-students">
      <div className="student-title">
        <p>{showPending ? "PENDING STUDENTS" : "APPROVED STUDENTS"}</p>
      </div>

      <div className={`table-container ${showPending ? "fade-in" : ""}`}>
        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Course</th>
              <th>Status</th>
              <th>Admin ID</th>
              <th>Trainer ID</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {showPending
              ? pendingStudents.length === 0 ? (
                  <tr>
                    <td colSpan="9" style={{ textAlign: "center", padding: "20px" }}>
                      No pending registrations
                    </td>
                  </tr>
                ) : (
                  pendingStudents.map((student) => (
                    <tr key={student.sNo}>
                      <td>{student.sNo}</td>
                      <td>{student.name}</td>
                      <td>{student.phone}</td>
                      <td>{student.email}</td>
                      <td>{student.course}</td>
                      <td>Pending</td>
                      <td>{adminId}</td>
                      <td>{student.trainer ? student.trainer.trId : "—"}</td>
                      <td>
                        <div className="action-buttons">
                          <button className="accept" onClick={() => handleAccept(student)}>
                            Accept
                          </button>
                          <button className="decline" onClick={() => handleDecline(student)}>
                            Decline
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )
              : students.length === 0 ? (
                  <tr>
                    <td colSpan="9" style={{ textAlign: "center", padding: "20px" }}>
                      No approved students yet
                    </td>
                  </tr>
                ) : (
                  students.map((student) => (
                    <tr key={student.sNo}>
                      <td>{student.sNo}</td>
                      {editingId === student.sNo ? (
                        <>
                          <td>
                            <input type="text" name="name" value={editForm.name} onChange={handleChange} />
                          </td>
                          <td>
                            <input type="text" name="phone" value={editForm.phone} onChange={handleChange} />
                          </td>
                          <td>
                            <input type="email" name="email" value={editForm.email} onChange={handleChange} />
                          </td>
                          <td>
                            <select name="course" value={editForm.course} onChange={handleChange}>
                              <option value="Python Fullstack">Python Fullstack</option>
                              <option value="Java Fullstack">Java Fullstack</option>
                              <option value="Data Science">Data Science</option>
                            </select>
                          </td>
                          <td>
                            Approved
                          </td>
                          <td>
                            {adminId}
                          </td>
                          <td>
                            {student.trainer ? student.trainer.trId : "—"}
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
                          <td>{student.name}</td>
                          <td>{student.phone}</td>
                          <td>{student.email}</td>
                          <td>{student.course}</td>
                          <td>Approved</td>
                          <td>{adminId}</td>
                          <td>{student.trainer ? student.trainer.trId : "—"}</td>
                          <td>
                            <div className="action-buttons">
                              <button onClick={() => handleEdit(student)}>Edit</button>
                              <button className="disabled" onClick={() => handleDelete(student.sNo)} disabled title="Delete is disabled">
                                Delete
                              </button>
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

      <div className="submit-bt-container">
        <button onClick={() => setShowPending(!showPending)}>
          {showPending ? "Approved Students" : "Pending Registrations"}
        </button>
      </div>
    </div>
  );
}

export default ViewStudents;
