// src/pages/Login.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { loginAPI } from "../api";
import { toast } from "react-toastify";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await loginAPI(email, password);
      localStorage.setItem("token", res.data.token);

      if (res.data?.token) {
        toast.success("Login successful!");
        onLogin?.(res.data.token, res.data.user);
      } else {
        toast.error("Invalid server response!");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Login failed!");
    } finally {
      setLoading(false);
    }
  };

  const handleGuest = () => {
    toast.info("Guest login active");
    onLogin?.("guest-token", {
      name: "Guest User",
      email: "guest@example.com",
      avatarUrl: "",
      headline: "Exploring AI Resume Analyzer",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 relative overflow-hidden">

      {/* Neon Blobs */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-indigo-600/30 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-500/20 blur-3xl rounded-full" />

      <div className="relative z-10 max-w-4xl w-full grid md:grid-cols-2 gap-8 px-6">
        
        {/* Text Area */}
        <div className="hidden md:flex flex-col justify-center text-slate-100">
          <h1 className="text-4xl font-extrabold mb-4">
            Welcome back to
            <span className="block text-indigo-400 mt-1">AI Resume Analyzer</span>
          </h1>
          <p className="text-slate-300 mb-6">
            Your Dashboard for ATS score, top IT roles & skill insights.
          </p>
          <div className="flex gap-2 text-xs">
            <span className="px-3 py-1 rounded-full border border-slate-700/70">⚡ ATS Optimized</span>
            <span className="px-3 py-1 rounded-full border border-slate-700/70">📈 IT Career Insights</span>
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-slate-900/70 border border-slate-700 shadow-xl shadow-indigo-900/50 rounded-2xl p-8 backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-slate-100 mb-3 text-center">Login</h2>

          <form onSubmit={submit} className="space-y-4">
            
            <div>
              <label className="text-xs text-slate-400">Email</label>
              <input
                type="email"
                required
                className="w-full mt-1 rounded-lg bg-slate-800/60 border border-slate-700 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="you@example.com"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs text-slate-400">Password</label>
              <input
                type="password"
                required
                className="w-full mt-1 rounded-lg bg-slate-800/60 border border-slate-700 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="••••••••"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm rounded-lg shadow-indigo-900/50 shadow-md transition disabled:opacity-70"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="mt-4 text-xs text-slate-400 flex justify-between items-center">
            <span>New here?</span>
            <Link className="text-indigo-300 hover:text-indigo-200 underline" to="/signup">
              Create an account
            </Link>
          </div>

          <button
            onClick={handleGuest}
            className="mt-6 w-full text-xs text-slate-300 underline hover:text-white"
          >
            Continue as Guest
          </button>
        </div>
      </div>
    </div>
  );
}
