// src/components/ATSScoreCard.jsx
import React from "react";
import { Doughnut } from "react-chartjs-2";
import "chart.js/auto";

export default function ATSScoreCard({ result }) {
  const score = result.score || 0;
  const jobTitle = result.jobTitle || "Job Role";
  const company = result.company || "Company";
  const matchedSkills = result.matchedSkills || [];
  const totalRequired = result.totalRequiredSkills || matchedSkills.length;

  const data = {
    labels: ["Matched", "Remaining"],
    datasets: [
      {
        data: [score, 100 - score],
        backgroundColor: ["#4f46e5", "#1e293b"],
        borderWidth: 0,
        cutout: "70%",
      },
    ],
  };

  const badgeClass =
    score >= 80
      ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/60"
      : score >= 60
      ? "bg-amber-500/15 text-amber-300 border-amber-400/60"
      : "bg-rose-500/15 text-rose-300 border-rose-400/60";

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {jobTitle}
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {company}
          </p>
        </div>
        <span
          className={`text-[10px] px-2 py-1 rounded-full border ${badgeClass}`}
        >
          ATS Score: {score}%
        </span>
      </div>

      {/* Donut + Skills */}
      <div className="flex items-center gap-3">
        <div className="w-20 h-20 relative">
          <Doughnut data={data} />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-semibold text-slate-100">
              {score}%
            </span>
          </div>
        </div>

        <div className="flex-1 text-xs text-slate-600 dark:text-slate-300">
          <p className="mb-1">
            Matched{" "}
            <span className="font-semibold">{matchedSkills.length}</span> /
            <span className="font-semibold"> {totalRequired}</span> required
            skills.
          </p>

          {matchedSkills.length > 0 ? (
            <>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Strong overlap in these skills:
              </p>
              <div className="mt-2 flex flex-wrap gap-1">
                {matchedSkills.slice(0, 6).map((s, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </>
          ) : (
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Very low match. Try adding more relevant skills.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
