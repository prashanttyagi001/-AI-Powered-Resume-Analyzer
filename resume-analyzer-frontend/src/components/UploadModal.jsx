// src/components/UploadModal.jsx
import React, { useState } from "react";
import { uploadResumeAPI } from "../api";
import { motion } from "framer-motion";

export default function UploadModal({ onClose, setUploadedResume, token }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [skillsText, setSkillsText] = useState("");

  const submit = async () => {
    if (!token || token === "guest-token") {
      alert("Please login to upload resume (guest mode not allowed).");
      onClose();
      return;
    }
    if (!file) return alert("Choose a file first!");

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("resume", file);

      const res = await uploadResumeAPI(formData);
      const resume = res.data?.resume || null;
      const matches = res.data?.matches || [];

      if (!resume) {
        alert("Server didn't return resume data");
        return;
      }
      if (res.data.matches) {localStorage.setItem("matchResults", JSON.stringify(res.data.matches));}
      setUploadedResume(resume, matches);
      if (matches.length > 0) {
        const best = [...matches].sort((a, b) => b.score - a.score)[0];
        alert("Resume uploaded & processed successfully!");
      } else {
        alert("Resume scanned, but no strong matches were found.");
      }

    
      onClose();
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Upload failed - Check backend logs");
    } finally {
      setLoading(false);
    }
  };
return (
  <>
    <textarea
      className="w-full mt-3 p-2 border rounded text-sm"
      placeholder="Enter your skills (comma separated: Java, SQL, React)"
      onChange={(e) => setSkillsText(e.target.value)}
      value={skillsText}
    ></textarea>
    <div className="fixed inset-0 bg-black/40 grid place-items-center z-50">
      <motion.div
        initial={{ scale: 0.97, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white dark:bg-slate-900 p-6 rounded-2xl w-full max-w-lg shadow-xl border border-slate-200 dark:border-slate-700"
      >
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
          Upload Resume (PDF Recommended)
        </h3>

        <input
          type="file"
          accept=".pdf,.txt"
          className="mt-4 w-full text-sm"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <div className="mt-6 flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded text-sm hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            Cancel
          </button>

          <button
            disabled={loading}
            onClick={submit}
            className="px-4 py-2 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-500 disabled:opacity-50"
          >
            {loading ? "Uploading..." : "Upload"}
          </button>
        </div>
      </motion.div>
    </div>
  </>
);
  
}
