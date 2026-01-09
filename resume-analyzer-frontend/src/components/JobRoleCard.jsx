// src/components/JobRoleCard.jsx
import React from "react";

export default function JobRoleCard({ job, onMatchClick }) {
  return (
    <div className="p-4 bg-white rounded-2xl shadow flex items-start justify-between">
      <div>
        <div className="text-lg font-semibold">{job.title}</div>
        <div className="text-sm text-slate-500">
          {job.company} • {job.salaryRange || "N/A"}
        </div>
        <div className="text-xs text-slate-600 mt-2">
          Skills: {job.requiredSkills?.join(", ") || "N/A"}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <button
          className="px-3 py-1 bg-indigo-600 text-white rounded"
          onClick={() => onMatchClick(job)}
        >
          Match
        </button>
        <button className="px-3 py-1 border rounded">
          Apply
        </button>
      </div>
    </div>
  );
}
