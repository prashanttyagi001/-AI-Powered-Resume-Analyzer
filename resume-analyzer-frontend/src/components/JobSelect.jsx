// src/components/JobSelect.jsx
import React, { useEffect, useState } from "react";
import { fetchJobs } from "../api/index.js";

export default function JobSelect({ setSelectedJob }) {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs()
      .then((res) => setJobs(res.data || [])) // ✔ Fixed
      .catch((err) => console.error("Error loading jobs:", err));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Select Job Role</h2>
      <select onChange={(e) => setSelectedJob(e.target.value)}>
        <option value="">-- choose job --</option>

        {jobs.map((job) => (
          <option value={job._id} key={job._id}>
            {job.title} — {job.company}
          </option>
        ))}
      </select>
    </div>
  );
}
