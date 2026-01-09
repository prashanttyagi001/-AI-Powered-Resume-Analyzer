// src/components/MatchModal.jsx
import React, { useEffect, useState } from "react";
import { matchResumeAPI } from "../api";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function MatchModal({ resume, job, onClose }) {
  const [matchResult, setMatchResult] = useState(null);
  const [resumeData, setResumeData] = useState(null);

  useEffect(() => {
    if (!resume?._id || !job?._id) return;

    const fetchData = async () => {
      try {
        // 🔹 correct GET API call
        const res = await matchResumeAPI(resume._id, job._id);
        setMatchResult(res.data);

        const r = await getResumeAPI(resume._id);
        setResumeData(r.data);
      } catch (err) {
        console.error("Error matching resume:", err);
      }
    };

    fetchData();
  }, [resume, job]);

  if (!matchResult) {
    return (
      <div className="fixed inset-0 bg-black/40 grid place-items-center z-50">
        <div className="bg-white p-6 rounded-xl shadow-lg">Matching...</div>
      </div>
    );
  }

  const chartData = [
    { name: job.title, value: matchResult.matchPercent }
  ];

  return (
    <div className="fixed inset-0 bg-black/40 grid place-items-center z-50">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white p-6 rounded-2xl w-full max-w-2xl shadow-lg"
      >
        <h3 className="text-lg font-semibold mb-2">Match Result</h3>

        <p className="text-sm text-slate-600 mb-3">
          Resume matched with <strong>{job.title}</strong>
        </p>

        <div className="bg-slate-50 p-3 rounded">
          <p className="font-semibold text-indigo-600 text-xl">
            {matchResult.matchPercent}% Match
          </p>

          <p className="mt-2 text-sm">
            <strong>Matched Skills:</strong> {matchResult.matchedSkills?.join(", ") || "None"}
          </p>

          <p className="mt-2 text-sm">
            <strong>Resume Skills:</strong> {resumeData?.skills?.join(", ") || "Not available"}
          </p>

          <p className="mt-2 text-sm">
            <strong>Required Skills:</strong> {matchResult.jobRequiredSkills?.join(", ") || "Unknown"}
          </p>
        </div>

        <div style={{ height: 200 }} className="mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#4F46E5" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <button
          onClick={onClose}
          className="mt-4 px-4 py-2 bg-red-500 text-white rounded"
        >
          Close
        </button>
      </motion.div>
    </div>
  );
}
