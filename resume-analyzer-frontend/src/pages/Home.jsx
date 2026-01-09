// src/pages/Home.jsx
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home({ onGuest }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="p-8 rounded-2xl bg-white shadow-2xl"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            <span className="text-indigo-600">Welcome to AI-Powered Resume Analyzer </span>
          </h1>
          <p className="text-indigo-600b-6">
            Upload your resume, get ATS score, visual match with job roles and suggestions to upskill.
          </p>

          <div className="flex gap-4">
            <Link to="/login" className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:scale-105 transition">
              Login
            </Link>
            <Link to="/signup" className="inline-block px-6 py-3 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition">
              Sign Up
            </Link>
            <button onClick={onGuest} className="ml-auto text-sm text-slate-500">Continue as Guest</button>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="p-6 rounded-2xl bg-gradient-to-tr from-indigo-50 to-white shadow-lg"
        >
          <div className="h-64 w-full flex items-center justify-center">
            {/* place any hero image or animated SVG here */}
            <svg className="w-48 h-48" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="#6366f1" strokeWidth="1.5" />
              <path d="M7 12h10" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M12 7v10" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-4 w-full text-center text-xs text-slate-400">© {new Date().getFullYear()} All rights reserved.</div>
    </div>
  );
}









/**import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-white flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold mb-4 text-blue-800">
        Welcome to AI Resume Analyzer
      </h1>
      <p className="text-gray-600 mb-8">
        Analyze your resume, get job suggestions, and explore IT trends!
      </p>
      <div className="flex space-x-4">
        <Link to="/login">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
            Login
          </button>
        </Link>
        <Link to="/signup">
          <button className="px-6 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-all">
            Sign Up
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;
*/