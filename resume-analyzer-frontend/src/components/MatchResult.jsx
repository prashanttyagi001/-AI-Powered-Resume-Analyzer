// src/components/MatchResult.jsx
import React, { useState, useEffect } from "react";
import { matchResumeAPI, getResumeAPI, fetchJobs } from "../api";

export default function MatchResult({ resume }) {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetchJobs().then((res) => setJobs(res.data));
  }, []);

  const calculateMatch = async () => {
    if (!selectedJob) return alert("Please select a Job Role!");

    try {
      const res = await matchResumeAPI(resume._id, selectedJob);
      setResult(res.data);
    } catch (err) {
      console.error("Match error:", err);
      alert("Match API Error. Check console.");
    }
  };

  return (
    <div className="p-5 bg-white shadow rounded-lg">
      <h2 className="font-semibold text-lg mb-3">Match Resume</h2>

      {/* Select Job */}
      <select
        className="border p-2 rounded w-full mb-3"
        onChange={(e) => setSelectedJob(e.target.value)}
        value={selectedJob}
      >
        <option value="">-- Select Job Role --</option>

        {jobs.map((job) => (
          <option key={job._id} value={job._id}>
            {job.title} - {job.company}
          </option>
        ))}
      </select>

      <button
        onClick={calculateMatch}
        className="bg-indigo-600 text-white px-4 py-2 rounded"
      >
        Calculate Match
      </button>

      {/* Show Result */}
      {result && (
        <div className="mt-4 p-4 bg-slate-100 rounded">
          <p className="text-indigo-700 font-bold text-xl">
            {result.matchPercent}% Match
          </p>

          <p className="mt-2"><strong>Matched Skills:</strong> {result.matchedSkills?.join(", ")}</p>
          <p className="mt-1"><strong>Missing:</strong> {result.missingSkills?.join(", ")}</p>
          <p className="mt-1"><strong>Required:</strong> {result.jobRequiredSkills?.join(", ")}</p>
        </div>
      )}
    </div>
  );
}
