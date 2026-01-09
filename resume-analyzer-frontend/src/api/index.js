// src/api/index.js
import axios from "axios";
import config from "../config.js";


const API = axios.create({
  baseURL: config.BASE_URL
});
// auto attach token
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});


/**API.interceptors.request.use((req) => {
  if(typeof window !== "undefined"){
    const token = localStorage.getItem("token");
    if (token && token  !== "[object Object]" ) {
      req.headers.Authorization = `Bearer ${token}`;
      config.headers = config.headers || {};
    
    }
  }
  return req;
}); */

// -------- AUTH --------
export const loginAPI = (email, password) =>
  API.post("/auth/login", { email, password });

export const signupAPI = (name, email, password) =>
  API.post("/auth/signup", { name, email, password });

export const getMeAPI = () => API.get("/auth/me");

export const updateProfileAPI = (payload) => API.put("/auth/profile", payload);

// -------- JOBS --------
export const fetchJobs = () => API.get("/jobs"); // local seeded jobs

export const fetchLiveJobs = (q = "software engineer", location = "India") =>
  API.get("/jobs/live", { params: { q, location } });

// -------- RESUME --------


export const uploadResumeAPI = (formData, token) =>
  API.post("/resume/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  });

/** 
export const uploadResumeAPI = (formData,token) =>
  API.post("/resume/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    
  });

export const getResumeAPI = (resumeId) => API.get(`/resume/${resumeId}`);   */

// -------- MATCH --------
export const matchResumeAPI = (resumeId, jobRoleId) =>
  API.post(`/match/${resumeId}/${jobRoleId}`);

export const getMatchHistoryAPI = () => API.get("/match/history/all");

