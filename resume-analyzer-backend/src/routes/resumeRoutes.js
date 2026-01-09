// src/routes/resumeRoutes.js
import express from "express";
import {
  upload,
  uploadResume,
  getResume,
  listMyResumes,
} from "../controllers/resumeController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";


const router = express.Router();

// Upload resume (protected)
router.post("/upload", authMiddleware, upload.single("resume"));

// Get single resume by id (protected)
router.get("/:id", authMiddleware, getResume);

// Get all resumes of logged-in user (optional, for history)
router.get("/", authMiddleware, listMyResumes);

export default router;
