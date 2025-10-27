// AddTrainer.js
import React, { useState } from "react";
import "./AddTrainer.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddTrainer() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    id: "",
    name: "",
    email: "",
    role: "",
    status: "",
    course: "",
    subject: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.status || !form.course || !form.subject) {
      alert("Please choose Status, Course and Subject");
      return;
    }

    try
    {
      const adminid = parseInt(localStorage.getItem("adminid"), 10);
      await axios.post("http://localhost:8084/Trainer/add", {
        trName: form.name,
        email: form.email,
        status: form.status,
        course: form.course,
        subject: form.subject,
        admin:{
          admId: adminid
        }
      });
      alert("Trainer added successfully");
      navigate("/adminpanel");
    }
    catch(error)
    {
      console.error("Error adding trainer:",error);
      alert("something went wrong while adding trainer");
    }
  };

  const handleCancel = () => {
    navigate("/adminpanel");
  };

  return (
    <form className="trainer-form" onSubmit={handleSubmit}>
      <div className="form-header"><p>ADD TRAINER</p></div>

      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        type="text"
        placeholder="Trainer Name"
        required
      />

      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        type="email"
        placeholder="Trainer Email"
        required
      />

      <select
        name="status"
        value={form.status}
        onChange={handleChange}
      >
        <option value="" disabled>Choose Status</option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>

      <select
        name="course"
        value={form.course}
        onChange={handleChange}
      >
        <option value="" disabled>Choose Course</option>
        <option value="Python Fullstack">Python Fullstack</option>
        <option value="Java Fullstack">Java Fullstack</option>
        <option value="Data Science">Data Science</option>
      </select>

      <select
        name="subject"
        value={form.subject}
        onChange={handleChange}
      >
        <option value="" disabled>Choose Subject</option>
        <option value="MYSQL">MYSQL</option>
        <option value="Frontend">Frontend</option>
        <option value="Backend">Backend</option>
      </select>

      <div className="buttonrow">
        {/* no onClick here — rely on onSubmit */}
        <button type="submit" className="add-button">Add</button>

        <button type="button" className="cancel-button" onClick={handleCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default AddTrainer;