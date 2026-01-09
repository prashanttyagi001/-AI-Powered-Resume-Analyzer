// src/routes/matchRoutes.js
import express from "express";
import {
  matchResumeToJob,
  getMatchHistory,
} from "../controllers/matchController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// POST /api/match/:resumeId/:jobRoleId
router.post("/:resumeId/:jobRoleId", authMiddleware, matchResumeToJob);

// GET /api/match/history
//router.get("/history/all", authMiddleware , getMatchHistory);

export default router;
