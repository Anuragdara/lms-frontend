import React, { useState } from "react";
import "./Register.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    course: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.course) {
      alert("Please choose a course");
      return;
    }

    if(!form.phone.length ===10)
    {
      alert("Phone number must be excatly 10 digits");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await axios.post("http://localhost:8084/Register/add", {
        name: form.name,
        phone: form.phone,
        email: form.email,
        course: form.course,
        password: form.password,
      });

      alert("Registration successful");
      navigate("/studentlogin");
    } catch (error) {
      console.error("Error registering user:", error);
      alert("Something went wrong while registering");
    }
  };

  const handleCancel = () => {
    navigate("/studentlogin");
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <div className="form-header"><p>REGISTER</p></div>

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          type="text"
          placeholder="Full Name"
          required
        />

        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          type="tel"
          placeholder="Phone Number"
          required
        />

        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          type="email"
          placeholder="Email"
          required
        />

        <select
          name="course"
          value={form.course}
          onChange={handleChange}
          required
        >
          <option value="" disabled>Choose Course</option>
          <option value="Python Fullstack">Python Fullstack</option>
          <option value="Java Fullstack">Java Fullstack</option>
          <option value="Data Science">Data Science</option>
        </select>
        
        <input
          name="password"
          value={form.password}
          onChange={handleChange}
          type="password"
          placeholder="Create Password"
          required
        />

        <input
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          type="password"
          placeholder="Confirm Password"
          required
        />

        <div className="buttonrow">
          <button type="submit" className="submit-button">Submit</button>
          <button type="button" className="cancel-button" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default Register;
