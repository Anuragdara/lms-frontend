import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentLogin.css";

const StudentLogin = () => {
  const navigate = useNavigate();
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8084/Register/Login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: studentId,       
          password: password     
        })
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("studentName", data.name);      
        localStorage.setItem("studentid", data.password);    
        setError('');
        navigate('/studentpanel');
      } else if(response.status === 403)
      {
        const message = await response.text();
        setError(message);
      } else if(response.status === 401)
      {
        setError('Invalid Student ID or Password');
      }
      else {
        setError('Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error("Login failed:", err);
      setError('Server error. Please try again later.');
    }
  };

  const handleregister = () => {
    navigate('/Register');
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="student-login-container">
      <h1 className="student-title-line">STUDENT</h1>
      <h1 className="student-title-lin">LOGIN</h1>
      <form className="student-form" onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Student ID"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          className="student-input"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="student-input"
          required
        />
        {error && <p style={{ color: 'white' }}>{error}</p>}
        <div className="student-button-row">
          <button type="submit" className="student-button">Login</button>
          <button type="button" onClick={handleBack} className="student-back-button">Back</button>
        </div>
        <button type="button" className="register-button" onClick={handleregister}>Register</button>
      </form>
    </div>
  );
};

export default StudentLogin;
