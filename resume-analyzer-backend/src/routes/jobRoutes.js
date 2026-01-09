// src/routes/jobRoutes.js
import express from "express";
import {
  createJobRole,
  getJobRoles,
  getLiveJobs,
} from "../controllers/jobController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// local job roles (DB) – used for matching
router.post("/", authMiddleware, createJobRole);
router.get("/", getJobRoles);

// LIVE jobs from RapidAPI (no auth needed or you can add protect)
router.get("/live", getLiveJobs);

export default router;
