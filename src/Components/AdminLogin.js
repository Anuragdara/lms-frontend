import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css"; 

const AdminLogin = () => {
  const navigate = useNavigate();
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8084/Admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          adName: adminId,        // Admin ID maps to adName in DB
          admId: parseInt(password) // Password maps to admId (int in DB)
        })
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("adminName", data.adName);
        localStorage.setItem("adminid", data.admId);
        setError('');
        navigate('/adminpanel');
      } else {
        setError('Invalid Admin ID or Password');
      }
    } catch (err) {
      console.error("Login failed:", err);
      setError('Something went wrong. Please try again.');
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="admin-login-container">
      <h1 className="admin-title-line">ADMIN</h1>
      <h1 className="admin-title-lin">LOGIN</h1>
      <form className="admin-form" onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Admin ID"
          value={adminId}
          onChange={(e) => setAdminId(e.target.value)}
          className="admin-input"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="admin-input"
          required
        />
        {error && <p style={{ color: 'white' }}>{error}</p>}
        <div className="admin-button-row">
          <button type="submit" className="admin-button">Login</button>
          <button type="button" onClick={handleBack} className="admin-back-button">Back</button>
        </div>
      </form>
    </div>
  );
};

export default AdminLogin;
