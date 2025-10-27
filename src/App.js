import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminLogin from "./Components/AdminLogin";
import TrainerLogin from "./Components/TrainerLogin";
import AdminPanel from "./Components/AdminPanel";
import TrainerPanel from "./Components/TrainerPanel";
import StudentLogin from "./Components/StudentLogin";
import Register from "./Components/Register";
import StudentPanel from "./Components/StudentPanel";
import "./App.css";

import { useNavigate } from "react-router-dom";
function Home() {
  const navigate = useNavigate();

  return (
    <div className="app-background">
      <nav className="navbar">
        <div className="navbar-brand">
          <img src="/assets/kapilogo.png" className="logo-image" alt="Logo" />
        </div>
        <div className="nav-login-buttons">
          <button onClick={() => navigate("/trainerlogin")}>Trainer Login</button>
          <button onClick={() => navigate("/adminlogin")}>Admin Login</button>
          <button onClick={() => navigate("/studentlogin")}>Student Login</button>
        </div>
      </nav>

      <div className="overlay">
        <div className="content">
          <h1>LEARNING MANAGEMENT SYSTEM</h1>
          <p>Smart Learning, Seamless Access.</p>
          <p>One platform for all your educational needs.</p>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/trainerlogin" element={<TrainerLogin />} />
        <Route path="/trainerpanel" element={<TrainerPanel/>}/>
        <Route path="/adminlogin" element={<AdminLogin />} />
        <Route path="/adminpanel" element={<AdminPanel />} />
        <Route path="/studentlogin" element={<StudentLogin/>} />
        <Route path="/Register" element={<Register/>} />
        <Route path="/studentpanel" element={<StudentPanel/>} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;