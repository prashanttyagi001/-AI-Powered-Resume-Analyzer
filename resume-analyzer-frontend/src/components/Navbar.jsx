// src/components/Navbar.jsx
import React, { useEffect, useState } from "react";
import { Bell } from "react-feather";
import ProfileMenu from "./ProfileMenu";
import { useNavigate } from "react-router-dom";

export default function Navbar({ user = {}, onOpenUpload, onLogout }) {
  const navigate = useNavigate();

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "G";

  // Theme state
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <nav className="flex items-center justify-between px-6 py-3 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      
      {/* Brand */}
      <button onClick={() => navigate("/")} className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold shadow-md">
          {initials}
        </div>
        <div className="hidden sm:block text-left">
          <p className="font-semibold text-slate-800 dark:text-white text-sm">Resume Analyzer</p>
          <p className="text-[11px] text-slate-500">Smarter Job Matching</p>
        </div>
      </button>

      {/* Right Section */}
      <div className="flex items-center gap-4">

        {/* Theme Toggle */}
        <button
          onClick={() => setDark(!dark)}
          className="w-8 h-8 rounded-full border border-slate-300 dark:border-slate-700 flex items-center justify-center text-xs"
          title="Theme Mode"
        >
          {dark ? "☀️" : "🌙"}
        </button>

        {/* User Details */}
        <div className="hidden md:block text-right text-xs">
          <p className="text-slate-700 dark:text-white font-medium">{user?.name || "Guest"}</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{user?.email || "guest@example.com"}</p>
        </div>

        {/* Notifications Button */}
        <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
          <Bell size={18} className="text-slate-500 dark:text-slate-400" />
        </button>

        {/* Resume Upload */}
        {user?.name && (
          <button
            onClick={onOpenUpload}
            className="hidden sm:block bg-indigo-600 text-white px-3 py-1.5 rounded-full text-xs shadow hover:bg-indigo-500 transition"
          >
            Upload Resume
          </button>
        )}

        {/* Profile Menu */}
        <ProfileMenu
          user={user}
          onLogout={onLogout}
          onEdit={() => window.dispatchEvent(new CustomEvent("open-profile-modal"))}
        />

      </div>
    </nav>
  );
}
