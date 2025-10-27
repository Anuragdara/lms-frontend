import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./TrainerPanel.css";
import AddReport from "./AddReport";
import ViewReports from "./ViewReports";
import AddMaterial from "./AddMaterial";
import ViewMaterial from "./ViewMaterial"

function TrainerPanel() {
  const [trainerName, setTrainerName] = useState("Trainer"); 
  const [activeView, setActiveView] = useState("dashboard");
  const navigate = useNavigate();

  useEffect(() => {
    const storedTrainer = localStorage.getItem("trainerName"); 
    if (storedTrainer) {
      setTrainerName(storedTrainer); 
    } else {
      navigate("/student"); // redirect if not logged in
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("trainerName");
    navigate("/student");
  };

  return (
    <div className="trainer-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h1>TRAINER PANEL</h1>
        <div className="buttoncol">
          <button 
            className={`button ${activeView === "dashboard" ? "active" : ""}`} 
            onClick={() => setActiveView("dashboard")}
          >
            Dashboard
          </button>

          <button 
            className={`button ${activeView === "addreport" ? "active" : ""}`} 
            onClick={() => setActiveView("addreport")}
          >
            Add Reports
          </button>
          <button 
            className={`button ${activeView === "viewreport" ? "active" : ""}`} 
            onClick={() => setActiveView("viewreport")}
          >
            View Reports
          </button>
          <button
            className={`button ${activeView === "addmaterial" ? "active" : ""}`} 
            onClick={() => setActiveView("addmaterial")}>Add Material</button>
            <button
            className={`button ${activeView === "viewmaterial" ? "active" : ""}`} 
            onClick={() => setActiveView("viewmaterial")}>View Material</button>
          <button className="buttonl" onClick={handleLogout}>Logout</button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="trainer-profile">
          <div className="profile-circle">{trainerName[0]}</div>
          <span>{trainerName}</span>
        </div>

        <div className="welcome-box">
          {activeView === "dashboard" && (
            <div className="welcome">
              <h1>WELCOME</h1>
              <h2>{trainerName.toUpperCase()}</h2>
            </div>
          )}

          {activeView === "addreport" && <AddReport/>}
          {activeView === "viewreport" && <ViewReports/>}
          {activeView === "addmaterial" && <AddMaterial/>}
          {activeView === "viewmaterial" && <ViewMaterial/>}
        </div>
      </main>
    </div>
  );
}

export default TrainerPanel;
