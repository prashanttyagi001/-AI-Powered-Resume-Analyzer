import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";

import authRoutes from "./src/routes/authRoutes.js";
import jobRoutes from "./src/routes/jobRoutes.js";
import resumeRoutes from "./src/routes/resumeRoutes.js";
import matchRoutes from "./src/routes/matchRoutes.js";
import trendRoutes from "./src/routes/trendRoutes.js"; 
//import { seedJobRoles } from "./src/seed/jobRoles.seed.js";
//seedJobRoles();


dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.get("/", (req, res) => {
  res.send("API running...");
});

// correct routes
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/match", matchRoutes);
app.use("/api/trends", trendRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server started on http://localhost:${PORT}`)
);
