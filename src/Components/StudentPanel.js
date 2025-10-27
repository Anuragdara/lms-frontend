import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentPanel.css";
import Viewbatch from "./Viewbatchs";
import ViewMaterial from "./ViewMaterial";

function StudentPanel() {
  const [studentName, setStudentName] = useState("Student");
  const [activeView, setActiveView] = useState("dashboard");
  const navigate = useNavigate();

  useEffect(() => {
    const storedStudent = localStorage.getItem("studentName");
    if (storedStudent) {
      setStudentName(storedStudent);
    } else {
      navigate("/studentlogin"); // redirect if not logged in
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("studentName");
    localStorage.removeItem("studentid");
    navigate("/studentlogin");
  };

  return (
    <div className="student-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h1>STUDENT PANEL</h1>
        <div className="buttoncol">
          <button
            className={`button ${activeView === "dashboard" ? "active" : ""}`}
            onClick={() => setActiveView("dashboard")}
          >
            Dashboard
          </button>

          <button
            className={`button ${activeView === "Viewbatch" ? "active" : ""}`}
            onClick={() => setActiveView("Viewbatch")}
          >
            View Batch
          </button>

          <button
            className={`button ${activeView === "viewmaterial" ? "active" : ""}`}
            onClick={() => setActiveView("viewmaterial")}
          >
            View Material
          </button>

          <button className="buttonl" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="student-profile">
          <div className="profile-circle">{studentName[0]}</div>
          <span>{studentName}</span>
        </div>

        <div className="welcome-box">
          {activeView === "dashboard" && (
            <div className="welcome">
              <h1>WELCOME</h1>
              <h2>{studentName.toUpperCase()}</h2>
            </div>
          )}

          {activeView === "Viewbatch" && <Viewbatch />}
          {activeView === "viewmaterial" && <ViewMaterial />}
        </div>
      </main>
    </div>
  );
}

export default StudentPanel;
