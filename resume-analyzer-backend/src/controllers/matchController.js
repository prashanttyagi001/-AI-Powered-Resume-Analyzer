// src/controllers/matchController.js
import Resume from "../models/resume.bak.js";
import JobRole from "../models/JobRole.js";
import Match from "../models/Match.js";

// Simple percentage match
const calcPercent = (resumeSkills, requiredSkills) => {
  if (!requiredSkills.length) return 0;

  const matched = requiredSkills.filter(skill =>
    resumeSkills.map(s => s.toLowerCase()).includes(skill.toLowerCase())
  );

  return Math.round((matched.length / requiredSkills.length) * 100);
};

// POST /api/match/:resumeId/:jobRoleId
export const matchResumeToJob = async (req, res) => {
  try {
    const { resumeId, jobRoleId } = req.params;

    const resume = await Resume.findById(resumeId);
    const job = await JobRole.findById(jobRoleId);

    if (!resume || !job) {
      return res.status(404).json({ message: "Resume or Job not found" });
    }

    const resumeSkills = resume.extractedSkills || [];
    const requiredSkills = job.requiredSkills || [];

    const matchPercentage = calcPercent(resumeSkills, requiredSkills);

    const matchedSkills = requiredSkills.filter(skill =>
      resumeSkills.map(s => s.toLowerCase()).includes(skill.toLowerCase())
    );

    const missingSkills = requiredSkills.filter(
      skill => !matchedSkills.includes(skill)
    );

    // Save Match History
    const record = await Match.create({
      user: req.user?._id || null,
      resume: resume._id,
      jobRole: job._id,
      matchPercentage,
      matchedSkills,
      missingSkills,
    });

    return res.json({
      matchPercentage,
      matchedSkills,
      missingSkills,
      requiredSkills,
      resumeSkills,
      job: {
        _id: job._id,
        title: job.title,
        company: job.company,
      },
    });
  } catch (err) {
    console.error("matchResumeToJob error:", err.message);
    return res.status(500).json({ message: "Match failed" });
  }
};

// GET /api/match/history/all
export const getMatchHistory = async (req, res) => {
  try {
    const list = await Match.find({ user: req.user?._id || null })
      .populate("jobRole")
      .sort({ createdAt: -1 })
      .limit(50);

    const formatted = list.map(m => ({
      id: m._id,
      createdAt: m.createdAt,
      matchPercentage: m.matchPercentage,
      matchedSkills: m.matchedSkills,
      missingSkills: m.missingSkills,
      jobTitle: m.jobRole?.title || "Unknown",
      company: m.jobRole?.company || "",
    }));

    return res.json(formatted);
  } catch (err) {
    console.error("getMatchHistory error:", err.message);
    return res.status(500).json({ message: "History fetch failed" });
  }
};
