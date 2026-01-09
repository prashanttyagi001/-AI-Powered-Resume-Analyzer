# -AI-Powered-Resume-Analyzer
This project is a full-stack AI-powered Resume Analyzer and ATS (Applicant Tracking System) Job Matching platform designed to help candidates evaluate their resumes against real job rolesThe platform features a modern dashboard UI, real-time job listings, visual ATS score charts, and skill badges to provide an intuitive user experience.


# 🚀 AI Powered Resume Analyzer & ATS

A full-stack AI-powered Resume Analyzer and Applicant Tracking System (ATS) that allows users to upload resumes, analyze skills, calculate ATS scores, and match candidates with the most relevant IT job roles.

This project is designed to simulate a real-world ATS used by recruiters and HR teams.

---

## ✨ Features

### 🔍 Resume Analysis
- Upload resume (PDF)
- Skill extraction & keyword matching
- ATS score calculation based on job requirements

### 🎯 Job Matching
- Top matched job roles based on skills
- Match percentage visualization
- Skill-wise comparison

### 📊 Dashboard UI
- ATS Score Donut Chart
- Skill match badges
- Top 3 Matched IT Roles cards
- Resume scan success UI

### 🔐 Authentication
- User Signup & Login
- JWT-based authentication
- Protected dashboard routes

---

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- Axios
- Chart.js / Recharts
- React Router

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Multer (File Upload)

---

## 📂 Project Structure
resume-analyzer/
│
├── resume-analyzer-frontend/
│ ├── src/
│ ├── components/
│ ├── pages/
│ ├── api/
│ └── config.js
│
├── resume-analyzer-backend/
│ ├── src/
│ ├── controllers/
│ ├── routes/
│ ├── models/
│ ├── uploads/
│ └── server.js
│
└── README.md

2️⃣ Backend Setup
cd resume-analyzer-backend
npm install


Create a .env file:

PORT=5000
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret_key


Run backend:

npm run dev

3️⃣ Frontend Setup
cd resume-analyzer-frontend
npm install
npm run dev

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/AI-Powered-Resume-Analyzer.git
