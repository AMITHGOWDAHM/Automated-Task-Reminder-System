import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import ReminderForm from "./components/ReminderForm";
import ReminderList from "./components/ReminderList";
import Signup from "./components/Signup";
import Login from "./components/Login";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

const Dashboard = () => {
  const [reload, setReload] = useState(false);
  const navigate = useNavigate();

  const handleReminderAdded = () => {
    setReload(!reload);
  };

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    navigate("/");
  };

  return (
    <div className="app-container">
      <h1>🧠 Smart Reminder System</h1>

      <button onClick={handleLogout} className="logout-btn">
        🚪 Logout
      </button>

      {/* Add New Reminder */}
      <ReminderForm onReminderAdded={handleReminderAdded} />

      {/* Show Reminders */}
      <ReminderList key={reload} />

      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
    </div>
  );
};

const ProtectedRoute = ({ element }) => {
  const userEmail = localStorage.getItem("userEmail");
  return userEmail ? element : <Login />;
};

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<ProtectedRoute element={<Dashboard />} />} />
      </Routes>
    </Router>
  );
};

export default App;
