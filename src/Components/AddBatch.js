// AddBatch.js
import React, { useEffect, useState } from "react";
import "./AddBatch.css";
import { useNavigate } from "react-router-dom";

function AddBatch() {
  const navigate = useNavigate();
  const [trainers, setTrainers] = useState([]);
  const [formData, setFormData] = useState({
    numberOfBatches: "",
    email: "",
    course: "",
    subject: "",
    trainerId: "",
    adminId: "" //  include adminId
  });
  const [rows, setRows] = useState([]);
  const [showTable, setShowTable] = useState(false);
  const [fade, setFade] = useState("fade-in");

  //  Get logged-in adminId from localStorage/sessionStorage
  useEffect(() => {
    const storedAdmin = JSON.parse(localStorage.getItem("admin")) || {};
    if (storedAdmin.adminId) {
      setFormData((prev) => ({ ...prev, adminId: storedAdmin.adminId }));
    }
  }, []);

  useEffect(() => {
    fetch("http://localhost:8084/Trainer/all")
      .then((res) => res.json())
      .then((data) => setTrainers(data))
      .catch((err) => console.error("Error fetching Trainers:", err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "email") {
      const trainer = trainers.find((t) => t.email === value);
      if (trainer) {
        setFormData({
          ...formData,
          email: trainer.email,
          course: trainer.course,
          subject: trainer.subject,
          trainerId: trainer.trId,
        });
      } else {
        setFormData({
          ...formData,
          email: value,
          course: "",
          subject: "",
          trainerId: "",
        });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleAddBatch = () => {
    if (!formData.email) {
      alert("Please choose a trainer email before adding batches.");
      return;
    }
    if (!formData.numberOfBatches || formData.numberOfBatches <= 0) {
      alert("Please enter a valid number of batches.");
      return;
    }

    const count = Math.max(1, Number(formData.numberOfBatches) || 1);
    const newRows = Array.from({ length: count }, () => ({
      batchName: "",
      startDate: "",
      endDate: "",
      startTime: "",
      endTime: "",
    }));
    setRows(newRows);

    setFade("fade-out");
    setTimeout(() => {
      setShowTable(true);
      setFade("fade-in");
    }, 400);
  };

  const handleRowChange = (index, e) => {
    const { name, value } = e.target;
    setRows((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [name]: value };
      return copy;
    });
  };

  const handleSubmit = () => {
    for (let row of rows) {
      if (!row.batchName || !row.startDate || !row.endDate || !row.startTime || !row.endTime) {
        alert("Please fill out all fields in the batch table before submitting.");
        return;
      }
    }

    const adminid = parseInt(localStorage.getItem("adminid"),10);
    const batchData = rows.map((row) => ({
      btName: row.batchName,
      stDate: row.startDate,
      enDate: row.endDate,
      stTime: row.startTime + ":00",
      enTime: row.endTime + ":00",
      course: formData.course,
      subject: formData.subject,
      trainer: { trId: formData.trainerId},
      admin:{ admId: adminid}
    }));

    fetch("http://localhost:8084/Batch/addAll", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(batchData),
    })
      .then((res) => {
        if (res.ok) {
          alert("Batches saved successfully!");
          navigate("/adminpanel");
        } else {
          alert("Error saving batches");
        }
      })
      .catch((err) => console.error("Error submitting batches:", err));
  };

  const handleCancel = () => {
    navigate("/adminpanel");
  };

  const handleCancelTable = () => {
    setFade("fade-out");
    setTimeout(() => {
      setShowTable(false);
      setFade("fade-in");
    }, 400);
  };

  return (
    <div>
      {!showTable && (
        <form className={`batch-form ${fade}`} onSubmit={(e) => e.preventDefault()}>
          <div className="form-header"><p>ADD BATCHES</p></div>

          <input
            type="number"
            name="numberOfBatches"
            value={formData.numberOfBatches}
            onChange={handleChange}
            placeholder="Number of Batches"
            required
          />

          <select name="email" value={formData.email} onChange={handleChange}>
            <option value="" disabled>Choose Trainer Email</option>
            {trainers.map((trainer) => (
              <option key={trainer.trId} value={trainer.email}>
                {trainer.email}
              </option>
            ))}
          </select>

          <input type="text" value={formData.course} placeholder="Course" readOnly />
          <input type="text" value={formData.subject} placeholder="Subject" readOnly />

          <div className="buttonrow">
            <button type="button" className="add-button" onClick={handleAddBatch}>
              Add
            </button>
            <button type="button" className="cancel-button" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {showTable && (
        <div className={`batch-table-container ${fade}`}>
          <div className="table-header"><p>BATCH TABLE</p></div>
          <table className="batch-table">
            <thead>
              <tr>
                <th>Batch Name</th>
                <th>Trainer ID</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Start Time</th>
                <th>End Time</th>
                <th>Course</th>
                <th>Subject</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index}>
                  <td>
                    <input
                      type="text"
                      name="batchName"
                      placeholder="Batch Name"
                      value={row.batchName}
                      onChange={(e) => handleRowChange(index, e)}
                    />
                  </td>
                  <td>{formData.trainerId}</td>
                  <td><input type="date" name="startDate" value={row.startDate} onChange={(e) => handleRowChange(index, e)} /></td>
                  <td><input type="date" name="endDate" value={row.endDate} onChange={(e) => handleRowChange(index, e)} /></td>
                  <td><input type="time" name="startTime" value={row.startTime} onChange={(e) => handleRowChange(index, e)} /></td>
                  <td><input type="time" name="endTime" value={row.endTime} onChange={(e) => handleRowChange(index, e)} /></td>
                  <td>{formData.course}</td>
                  <td>{formData.subject}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="buttonow">
            <button type="button" className="submit-button" onClick={handleSubmit}>
              Submit
            </button>
            <button type="button" className="cance-button" onClick={handleCancelTable}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AddBatch;
