import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminPanel.css";
import AddTrainer from "./AddTrainer";
import ViewTrainers from "./ViewTrainer";
import AddBatch from "./AddBatch";
import ViewBatch from "./ViewBatch";
import ViewReports from "./ViewReport";
import ViewStudents from "./ViewStudents";
function AdminPanel() {
  const [adminName, setAdminName] = useState("Anurag");
  const [activeView, setActiveView] = useState("dashboard"); // lowercase
  const navigate = useNavigate();

  useEffect(() => {
    const storedAdmin = localStorage.getItem("adminName");
    if (storedAdmin) setAdminName(storedAdmin);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("adminName");
    navigate("/adminlogin");
  };

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h1>ADMIN PANEL</h1>
        <div className="buttoncol">
          <button  className={`button ${activeView === "dashboard" ? "active" : ""}`}  onClick={() => setActiveView("dashboard")}  >Dashboard</button>
          <button className={`button ${activeView === "addBatch" ? "active" : ""}`} onClick={() => setActiveView("addBatch")}>Add Batch</button>
          <button className={`button ${activeView === "viewBatch" ? "active" : ""}`} onClick={() => setActiveView("viewBatch")}>View Batch</button>
          <button  className={`button ${activeView === "addTrainer" ? "active" : ""}`} onClick={() => setActiveView("addTrainer")}>Add Trainer</button>
          <button className={`button ${activeView === "viewTrainer" ? "active" : ""}`} onClick={() => setActiveView("viewTrainer")}>View Trainer</button>
          <button className={`button ${activeView === "viewReport" ? "active" : ""}`} onClick={() => setActiveView("viewReport")}>View Report</button>
          <button className={`button ${activeView === "viewStudents" ? "active" : ""}`} onClick={() => setActiveView("viewStudents")}>View Students</button>
         <button className="buttonn" onClick={handleLogout}>Logout</button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top-right Admin Profile */}
        <div className="admin-profile">
          <div className="profile-circle">{adminName[0]}</div>
          <span>{adminName[0]}</span>
        </div>

        {/* Conditional Content */}
        <div className="welcome-box fade-in">
          {activeView === "dashboard" && (
            <div className="welcome">
              <h1>WELCOME</h1>
              <h2>{adminName[0].toUpperCase()}</h2>
            </div>
          )}

          {activeView === "addTrainer" && <AddTrainer/>}
          {activeView === "addBatch" && <AddBatch/>}
          {activeView === "viewTrainer" && <ViewTrainers/>}
          {activeView === "viewBatch" && <ViewBatch/>}
          {activeView === "viewReport" && <ViewReports/>}
          {activeView === "viewStudents" && <ViewStudents/>}
        </div>
      </main>
    </div>
  );
}

export default AdminPanel;
