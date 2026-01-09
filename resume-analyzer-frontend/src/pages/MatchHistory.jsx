// src/pages/MatchHistory.jsx
import React, { useEffect, useState } from "react";
import { getMatchHistoryAPI } from "../api";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";
import { Link } from "react-router-dom";

const COLORS = ["#6366F1", "#F97316", "#22C55E", "#E11D48", "#0EA5E9"];

export default function MatchHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const res = await getMatchHistoryAPI();
        const data =
          res.data?.matches ||
          res.data?.history ||
          res.data ||
          [];
        setHistory(data);
      } catch (err) {
        console.error("Match history error:", err);
      }
    };
    loadHistory();
  }, []);

  const byJob = Object.values(
    history.reduce((acc, item) => {
      const key = item.jobTitle || "Unknown";
      if (!acc[key]) acc[key] = { name: key, value: 0 };
      acc[key].value++;
      return acc;
    }, {})
  );

  const byScore = history
    .slice()
    .sort((a, b) => b.matchPercentage - a.matchPercentage)
    .map((item, i) => ({
      name: item.jobTitle
        ? `${item.jobTitle.slice(0, 12)}#${i + 1}`
        : `Match#${i + 1}`,
      score: item.matchPercentage,
    }));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold dark:text-white">
            Match History
          </h1>
          <Link
            to="/dashboard"
            className="text-xs text-indigo-500 underline"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Donut */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 p-4 border rounded-xl">
            <h2 className="text-sm font-medium mb-3">Matches by Job Role</h2>
            <div className="h-64">
              {byJob.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={byJob}
                      dataKey="value"
                      innerRadius={50}
                      outerRadius={85}
                      paddingAngle={2}
                    >
                      {byJob.map((entry, index) => (
                        <Cell
                          key={index}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-center text-xs text-slate-500">
                  No match records
                </p>
              )}
            </div>
          </div>

          {/* Bar */}
          <div className="bg-white dark:bg-slate-900 p-4 border rounded-xl">
            <h2 className="text-sm font-medium mb-3">Match Scores</h2>
            <div className="h-64">
              {byScore.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={byScore}>
                    <XAxis dataKey="name" hide />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="score" fill="#6366F1" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-center text-xs text-slate-500">
                  No scores to show
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Recent Table */}
        <div className="bg-white dark:bg-slate-900 p-4 border rounded-xl">
          <h2 className="text-sm font-medium mb-3">
            Recent Matches
          </h2>

          <table className="w-full text-xs">
            <thead>
              <tr className="text-left text-slate-500">
                <th className="pb-2">Job</th>
                <th className="pb-2">Company</th>
                <th className="pb-2">Score</th>
                <th className="pb-2">Matched</th>
                <th className="pb-2">Missing</th>
                <th className="pb-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {history.length > 0 ? (
                history.map((item, i) => (
                  <tr key={i} className="border-t border-slate-200">
                    <td className="py-2">{item.jobTitle}</td>
                    <td className="py-2">{item.company}</td>
                    <td className="py-2">{item.matchPercentage}%</td>
                    <td className="py-2">
                      {item.matchedSkills?.slice(0, 3).join(", ") || "-"}
                    </td>
                    <td className="py-2">
                      {item.missingSkills?.slice(0, 3).join(", ") || "-"}
                    </td>
                    <td className="py-2 text-slate-400">
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString()
                        : "-"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-3 text-center text-slate-400">
                    No match history available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
