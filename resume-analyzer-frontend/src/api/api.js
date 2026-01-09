// src/api.js
/**import axios from "axios";

// ------------------------------------
// 🔗 BASE API CONFIG
// ------------------------------------
const API = axios.create({
  baseURL: "http://localhost:5000/api", // your backend API prefix
});

// Attach token automatically (optional)
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

// ------------------------------------
// 🟦 AUTH APIs
// ------------------------------------
export const signupAPI = (payload) => API.post("/pages/Signup", payload);
export const loginAPI = (payload) => API.post("/pages/Login", payload);

// ------------------------------------
// 🟩 JOB APIs
// ------------------------------------
export const fetchJobs = () => API.get("/jobs");

export const createJobAPI = (payload) =>
  API.post("/jobs", payload); // token auto added

// ------------------------------------
// 🟨 RESUME APIs
// ------------------------------------
export const uploadResumeAPI = (formData) =>
  API.post("/resume/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const getResumeAPI = (resumeId) => API.get(`/resume/${resumeId}`);

// ------------------------------------
// 🟧 MATCH APIs
// ------------------------------------
export const matchResumeAPI = (resumeId) =>
  API.post(`/match/for-resume/${resumeId}`);

// ------------------------------------
// 📰 TECH NEWS (NewsAPI)
// ------------------------------------
export const getTechNewsAPI = async () => {
  const res = await axios.get(
    `https://newsapi.org/v2/top-headlines?category=technology&language=en&apiKey=f0ab8b50a8a7473d96dbb4f944e4fdd7`
  );
  return res.data.articles;
};

// ------------------------------------
// 💼 Job Trends (RapidAPI)
// ------------------------------------
export const getJobTrendsAPI = async () => {
  const res = await axios.get("https://linkedin-jobs-search.p.rapidapi.com/", {
    headers: {
      "X-RapidAPI-Key": "c5c6152139msh8dc1eff11f0e696p115f1ejsne523cbda2426",
      "X-RapidAPI-Host": "linkedin-jobs-search.p.rapidapi.com",
    },
  });
  return res.data;
};

// ------------------------------------
// 🎬 Tech Videos (YouTube API)
// ------------------------------------
export const getTechVideosAPI = async () => {
  const res = await axios.get(
    `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=6&q=latest+tech+trends&type=video&key=AIzaSyBXIhXntii7nFcWZ9IYyVlgmK1W_TEH8DM`
  );
  return res.data.items;
};

export async function matchResumeAPI(resumeId, token) {
  const res = await fetch(`${API_URL}/match/for-resume/${resumeId}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error("Match failed");
  return await res.json();
}

export async function fetchJobs(token) {
  const res = await fetch(`${API_URL}/jobs`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error("Unable to fetch jobs");
  return await res.json();
}



*/