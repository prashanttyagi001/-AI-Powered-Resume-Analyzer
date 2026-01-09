# Setup (from resume-analyzer-backend folder)

1. Copy .env.example to .env and fill MONGO_URI and JWT_SECRET.
2. Install dependencies:
   npm install

3. Seed sample jobs:
   npm run seed

4. Start dev server:
   npm run dev

# API endpoints
POST /api/auth/signup      { name, email, password }
POST /api/auth/login       { email, password }
GET  /api/jobs             list all job roles
POST /api/jobs             create job (protected - add Authorization header)
POST /api/resume/upload    upload resume file (protected) form field: resume (file)
POST /api/match/for-resume/:resumeId  compute matches (protected)
GET  /api/resume/:id       get resume doc (protected)
