// src/App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import MatchHistory from "./pages/MatchHistory";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const navigate = useNavigate();

  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(
    localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user"))
      : null
  );

  useEffect(() => {
    if (!token) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  }, [token]);

  const handleLogin = (tokenVal, userData) => {
    setToken(tokenVal);
    setUser(userData);
    localStorage.setItem("token", tokenVal);
    localStorage.setItem("user", JSON.stringify(userData));
    navigate("/dashboard");
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleGuest = () => {
    setToken("guest-token");
    setUser({
      name: "Guest User",
      email: "guest@example.com",
      avatarUrl: "",
      headline: "Exploring AI Resume Analyzer",
    });
    navigate("/dashboard");
  };

  return (
    <>
      <Routes>
        <Route path="/" element={<Home onGuest={handleGuest} />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup onLogin={handleLogin} />} />

        <Route
          path="/dashboard"
          element={<Dashboard token={token} user={user} onLogout={handleLogout} />}
        />

        <Route
          path="/history"
          element={<MatchHistory token={token} user={user} />}
        />

        <Route path="*" element={<div className="p-10">Page not found</div>} />
      </Routes>

      {/* Toast Popup Messages */}
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}

// IMPORTANT: Wrap this App inside Router in main.jsx
