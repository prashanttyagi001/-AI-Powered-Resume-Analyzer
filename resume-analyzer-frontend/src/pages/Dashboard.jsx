// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import TrendCard from "../components/TrendCard";
import NewsCard from "../components/NewsCard";
import JobRoleCard from "../components/JobRoleCard";
import Footer from "../components/Footer";
import UploadModal from "../components/UploadModal";
import MatchModal from "../components/MatchModal";
import ProfileModal from "../components/ProfileModal";
import { fetchJobs, fetchLiveJobs } from "../api";
import { trends } from "../data/trends";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import ATSScoreCard from "../components/ATSScoreCard";

export default function Dashboard({ token, user, onLogout }) {
  const [jobs, setJobs] = useState([]);
  const [liveJobs, setLiveJobs] = useState([]);
  const [liveLoading, setLiveLoading] = useState(false);

  const [showUpload, setShowUpload] = useState(false);
  const [uploadedResume, setUploadedResume] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [resume, setResume] = useState(null);
  const [matches, setMatches] = useState([]); // 🔥 ATS results

  const [showProfileModal, setShowProfileModal] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => setShowProfileModal(true);
    window.addEventListener("open-profile-modal", handler);
    return () => window.removeEventListener("open-profile-modal", handler);
  }, []);

  useEffect(() => {
    loadLocalJobs();
    loadLiveJobs();
  }, []);

  const loadLocalJobs = async () => {
    try {
      const res = await fetchJobs();
      setJobs(res.data || []);
    } catch (err) {
      console.error("Jobs Fetch Error:", err);
    }
  };

  const loadLiveJobs = async () => {
    setLiveLoading(true);
    try {
      const res = await fetchLiveJobs();
      setLiveJobs(res.data.jobs || []);
    } catch (err) {
      console.error("Live jobs error:", err);
    } finally {
      setLiveLoading(false);
    }
  };

  const handleProfileUpdated = (updatedUser) => {
    localStorage.setItem("user", JSON.stringify(updatedUser));
    window.location.reload();
  };

  const preventGuestMatch = () => {
    if (!token || token === "guest-token") {
      alert("Login required for job matching!");
      return true;
    }
    return false;
  };

  // 🔥 UploadModal se resume + matches ka data yahan aayega
  const handleUploadedResume = (resumeData, matchResults = []) => {
    setUploadedResume(resumeData);
    setResume(resumeData);
    setMatches(matchResults || []);
  };

  const topMatches = [...matches]
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-slate-200 dark:from-slate-950 dark:to-slate-900">
      <Navbar
        user={user}
        onOpenUpload={() => setShowUpload(true)}
        onLogout={onLogout}
      />

      <div className="flex-1 flex gap-6 p-4 md:p-6 max-w-6xl mx-auto w-full">
        {/* Left Sidebar - Trends */}
        <aside className="w-72 hidden lg:block">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow p-4">
            <h3 className="font-semibold text-sm mb-3">Current IT Trends</h3>
            <div className="space-y-3">
              {trends.map((t) => (
                <TrendCard
                  key={t.id}
                  title={t.title}
                  image={t.image}
                  url={t.url}
                />
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 space-y-6">
          {/* News + Live Jobs (original) */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* IT News */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl shadow border p-4">
              <h2 className="font-semibold mb-3">Latest IT News</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <NewsCard
                  title="AI in 2025"
                  description="New Future Skills 🔥"
                  image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQu8pFmJTF3i3qK3547Ag3TNyYWoLvS1AEdQ&s"
                />
                <NewsCard
                  title="Cloud Growth"
                  description="AWS • Azure • GCP demand rising"
                  image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800"
                />
              </div>
            </div>

            {/* Live Jobs */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border shadow p-4">
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-semibold">Live Jobs</h2>
                <button
                  className="text-[11px] text-indigo-500 underline"
                  onClick={loadLiveJobs}
                >
                  {liveLoading ? "Updating..." : "Refresh"}
                </button>
              </div>

              <div className="space-y-2 max-h-64 overflow-auto pr-1">
                {liveJobs.length === 0 && (
                  <p className="text-xs text-slate-400">
                    Loading latest jobs...
                  </p>
                )}

                {liveJobs.slice(0, 8).map((job, i) => (
                  <div
                    key={i}
                    className="border rounded-lg p-2 text-xs dark:border-slate-700"
                  >
                    <strong>{job.title}</strong>
                    <p className="text-[11px] text-slate-500">
                      {job.company} • {job.location}
                    </p>
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-indigo-500 underline"
                    >
                      View →
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* ⭐ ATS SCORE - TOP MATCHES SECTION (under News, as you asked) */}
          {topMatches.length > 0 && (
            <section className="bg-white dark:bg-slate-900 rounded-2xl border shadow p-4">
              <div className="flex justify-between items-center mb-3">
                <h2 className="font-semibold">
                  Top Matches for Your Latest Resume
                </h2>
                <span className="text-[11px] text-slate-500">
                  Showing top {topMatches.length} roles
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1">
                {topMatches.map((m, idx) => (
                  <ATSScoreCard key={idx} result={m} />
                ))}
              </div>
            </section>
          )}

          {/* Hiring Now (original) */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl border shadow p-4">
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-semibold">Hiring Now</h2>
            </div>

            <div className="grid gap-4">
              {jobs.length > 0 ? (
                jobs.map((job) => (
                  <JobRoleCard
                    key={job._id}
                    job={job}
                    onMatchClick={() => {
                      if (preventGuestMatch()) return;
                      if (!uploadedResume)
                        return alert("Please upload your resume first!");
                      setSelectedJob(job);
                    }}
                  />
                ))
              ) : (
                <p className="text-sm text-slate-400">No job data available.</p>
              )}
            </div>
          </section>
        </main>
      </div>

      <Footer />

      {/* Modals */}
      {showUpload && (
        <UploadModal
          onClose={() => setShowUpload(false)}
          setUploadedResume={handleUploadedResume}
          token={token}
        />
      )}

      {selectedJob && uploadedResume && (
        <MatchModal
          resume={uploadedResume}
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
        />
      )}

      {showProfileModal && (
        <ProfileModal
          user={user}
          onClose={() => setShowProfileModal(false)}
          onUpdated={handleProfileUpdated}
        />
      )}
    </div>
  );
}






































































































































/**import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import TrendCard from "../components/TrendCard";
import NewsCard from "../components/NewsCard";
import JobRoleCard from "../components/JobRoleCard";
import Footer from "../components/Footer";
import UploadModal from "../components/UploadModal";
import MatchModal from "../components/MatchModal";
import ProfileModal from "../components/ProfileModal";
import { fetchJobs, fetchLiveJobs } from "../api";
import { trends } from "../data/trends";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import ATSScoreCard from "../src/components/ATSScoreCard";


export default function Dashboard({ token, user, onLogout }) {
  const [jobs, setJobs] = useState([]);
  const [liveJobs, setLiveJobs] = useState([]);
  const [liveLoading, setLiveLoading] = useState(false);

  const [showUpload, setShowUpload] = useState(false);
  const [uploadedResume, setUploadedResume] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [resume, setResume] = useState(null);
  const [matches, setMatches] = useState([]);

  const [showProfileModal, setShowProfileModal] = useState(false);

  const navigate = useNavigate();

 

  useEffect(() => {
    const handler = () => setShowProfileModal(true);
    window.addEventListener("open-profile-modal", handler);
    return () => window.removeEventListener("open-profile-modal", handler);
  }, []);

  useEffect(() => {
    loadLocalJobs();
    loadLiveJobs();
  }, []);

  const loadLocalJobs = async () => {
    try {
      const res = await fetchJobs();
      setJobs(res.data || []);
    } catch (err) {
      console.error("Jobs Fetch Error:", err);
    }
  };

  const loadLiveJobs = async () => {
    setLiveLoading(true);
    try {
      const res = await fetchLiveJobs();
      setLiveJobs(res.data.jobs || []); // 🔥 fix structure
    } catch (err) {
      console.error("Live jobs error:", err);
    } finally {
      setLiveLoading(false);
    }
  };

  const handleProfileUpdated = (updatedUser) => {
    localStorage.setItem("user", JSON.stringify(updatedUser));
    window.location.reload();
  };

  const preventGuestMatch = () => {
    if (!token || token === "guest-token") {
      alert("Login required for job matching!");
      return true;
    }
    return false;
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-slate-200 dark:from-slate-950 dark:to-slate-900">
      <Navbar
        user={user}
        onOpenUpload={() => setShowUpload(true)}
        onLogout={onLogout}
      />

      <div className="flex-1 flex gap-6 p-4 md:p-6 max-w-6xl mx-auto w-full">
        
        {/* Left Sidebar - Trends *//**
        <aside className="w-72 hidden lg:block">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow p-4">
            <h3 className="font-semibold text-sm mb-3">Current IT Trends</h3>
            <div className="space-y-3">
              {trends.map((t) => (
                <TrendCard key={t.id} title={t.title} image={t.image} url={t.url} />
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */ /**
        <main className="flex-1 space-y-6">
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* IT News */  /**
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl shadow border p-4">
              <h2 className="font-semibold mb-3">Latest IT News</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <NewsCard title="AI in 2025" description="New Future Skills 🔥" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQu8pFmJTF3i3qK3547Ag3TNyYWoLvS1AEdQ&s"/>
                <NewsCard title="Cloud Growth" description="AWS • Azure • GCP demand rising" image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800"/>
              </div>
            </div>

            {/* Live Jobs */ /**
            <div className="bg-white dark:bg-slate-900 rounded-2xl border shadow p-4">
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-semibold">Live Jobs</h2>
                <button className="text-[11px] text-indigo-500 underline" onClick={loadLiveJobs}>
                  {liveLoading ? "Updating..." : "Refresh"}
                </button>
              </div>

              <div className="space-y-2 max-h-64 overflow-auto pr-1">
                {liveJobs.length === 0 && <p className="text-xs text-slate-400">Loading latest jobs...</p>}

                {liveJobs.slice(0, 8).map((job, i) => (
                  <div key={i} className="border rounded-lg p-2 text-xs dark:border-slate-700">
                    <strong>{job.title}</strong>
                    <p className="text-[11px] text-slate-500">{job.company} • {job.location}</p>
                    <a href={job.url} target="_blank" className="text-indigo-500 underline">
                      View →
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Hiring Now */ /**
          <section className="bg-white dark:bg-slate-900 rounded-2xl border shadow p-4">
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-semibold">Hiring Now</h2>
            </div>

            <div className="grid gap-4">
              {jobs.length > 0 ? (
                jobs.map((job) => (
                  <JobRoleCard
                    key={job._id}
                    job={job}
                    onMatchClick={() => {
                      if (preventGuestMatch()) return;
                      if (!uploadedResume) return alert("Please upload your resume first!");
                      setSelectedJob(job);
                    }}
                  />
                ))
              ) : (
                <p className="text-sm text-slate-400">No job data available.</p>
              )}
            </div>
          </section>
        </main>
      </div>

      <Footer />

      {/* Modals */ /**
      {showUpload && (
        <UploadModal onClose={() => setShowUpload(false)} setUploadedResume={setUploadedResume} token={token}/>
      )}

      {selectedJob && uploadedResume && (
        <MatchModal resume={uploadedResume} job={selectedJob} onClose={() => setSelectedJob(null)}/>
      )}

      {showProfileModal && (
        <ProfileModal user={user} onClose={() => setShowProfileModal(false)} onUpdated={handleProfileUpdated}/>
      )}
    </div>
  );
}
 */