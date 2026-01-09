
import multer from "multer";
import path from "path";
import fs from "fs";
import Resume from "../models/resume.bak.js";
import JobRole from "../models/JobRole.js";
import Match from "../models/Match.js";

// Multer Upload config
const storage = multer.diskStorage({
  destination(req, file, cb) {
    const dir = "uploads";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    cb(null, dir);
  },
  filename(req, file, cb) {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + "-" + file.originalname);
  },
});
export const upload = multer({ storage });

// Fake skill extractor ---> direct from filename
function extractSkills(name) {
  const lowercase = name.toLowerCase();
  const skillsList = ["react", "node", "express", "mongodb", "aws", "git", "python", "java"];

  return skillsList.filter(skill => lowercase.includes(skill));
}

// Upload Resume
export const uploadResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No File Found" });

    const fileName = req.file.originalname;

    // Extract skills from filename
    const skills = extractSkills(fileName);
    console.log("📌 Skills extracted:", skills);

    const resume = await Resume.create({
      user: req.user?._id || null,
      fileName,
      filePath: req.file.path,
      extractedSkills: skills,
      text: "Sample extracted text",
    });

    const jobs = await JobRole.find();
    const matchResults = jobs.map(job => {
      const required = job.requiredSkills.map(s => s.toLowerCase());
      const matched = skills.filter(s => required.includes(s));
      const score = Math.round((matched.length / required.length) * 100);

      return { jobRole: job._id, score, matchedSkills: matched };
    });

    await Match.deleteMany({ resume: resume._id });
    await Match.insertMany(matchResults.map(r => ({
      resume: resume._id, ...r
    })));

    return res.status(200).json({
      message: "Uploaded ✔ | Auto Matched ✔",
      resume,
      matches: matchResults
    });

  } catch (err) {
    console.error("Upload Error:", err);
    res.status(500).json({ message: "Server error during upload" });
  }
};

// Get single resume
export const getResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    if (!resume) return res.status(404).json({ message: "Resume not found" });
    res.json(resume);
  } catch (err) {
    console.error("Get resume error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// List user resumes
export const listMyResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user?._id || null }).sort({ createdAt: -1 });
    res.json(resumes);
  } catch (err) {
    console.error("List resumes error:", err);
    res.status(500).json({ message: "Server error" });
  }
};























































// src/controllers/resumeController.js

/** src/controllers/resumeController.js

import JobRole from "../models/JobRole.js";
import Match from "../models/Match.js";
import Resume from "../models/resume.bak.js";

import multer from "multer";
import path from "path";
import fs from "fs";
import textract from "textract";
import { extractSkillsFromText } from "../utils/skillExtractor.js";

/** -------------------------------- Multer Config --------------------------------
const storage = multer.diskStorage({
  destination(req, file, cb) {
    const dir = "uploads";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    cb(null, dir);
  },
  filename(req, file, cb) {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + "-" + file.originalname);
  },
});

export const upload = multer({ storage });
// -------------------------- Upload & Analyze Resume ---------------------------
export const uploadResume = async (req, res) => {
  try {
    const { skills } = req.body; // frontend se aayengi
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const resume = await Resume.create({
      user: req.user?._id || null,
      fileName: req.file.originalname,
      filePath: req.file.path,
      extractedSkills: skills || []
    });

    const jobs = await JobRole.find();
    const matchResults = jobs.map(job => {
      const required = job.requiredSkills.map(s => s.toLowerCase());
      const extracted = (skills || []).map(s => s.toLowerCase());
      const matched = required.filter(r => extracted.includes(r));
      const score = Math.round((matched.length / required.length) * 100);

      return {
        jobRole: job._id,
        jobTitle: job.title,
        company: job.company,
        score,
        matchedSkills: matched,
        totalRequiredSkills: required.length
      };
    });

    await Match.deleteMany({ resume: resume._id });
    await Match.insertMany(
      matchResults.map(m => ({ resume: resume._id, ...m }))
    );

    res.status(200).json({
      message: "Resume saved & matched!",
      resume,
      matches: matchResults
    });

  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ message: "Failed" });
  }
};









// ---------------------------- Fetch Single Resume ----------------------------
export const getResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    if (!resume)
      return res.status(404).json({ message: "Resume not found" });
    res.json(resume);
  } catch (err) {
    console.error("Get resume error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ---------------------------- List All My Resumes ----------------------------
export const listMyResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(resumes);
  } catch (err) {
    console.error("List resumes error:", err);
    res.status(500).json({ message: "Server error" });
  }
};










/** ---------------------------- Upload & Analyze Resume --------------------------
export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const ext = path.extname(req.file.originalname).toLowerCase();
    let rawText = "";

    // Extract text based on file type
    if (ext === ".txt") {
      rawText = fs.readFileSync(req.file.path, "utf8");
    } else if (ext === ".pdf") {
      rawText = await new Promise((resolve, reject) => {
        textract.fromFileWithPath(
          req.file.path,
          { preserveLineBreaks: true },
          (err, text) => {
            if (err) return reject(err);
            resolve(text || "");
          }
        );
      });
    } else {
      return res.status(400).json({ message: "Only .pdf or .txt allowed" });
    }

    console.log("Extracted PDF text length:", rawText.length);

    // Extract skills
    const skills = extractSkillsFromText(rawText) || [];
    console.log("Extracted Skill List:", skills);

    // Save resume in DB
    const resume = await Resume.create({
      user: req.user?._id || null,
      fileName: req.file.originalname,
      filePath: req.file.path,
      extractedSkills: skills,
      text: rawText,
    });

    console.log("Resume Saved:", resume._id);*/












































/**import JobRole from "../models/JobRole.js";
import Match from "../models/Match.js";

import multer from "multer";
import path from "path";
import fs from "fs";
import Resume from "../models/resume.bak.js";

// pdf-parse v2+ API ki jagah pdf extraction use krre hai 
import textract from "textract";

import { extractSkillsFromText } from "../utils/skillExtractor.js";



// Multer storage config
const storage = multer.diskStorage({
  destination(req, file, cb) {
    const dir = "uploads";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    cb(null, dir);
  },
  filename(req, file, cb) {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + "-" + file.originalname);
  },
});

export const upload = multer({ storage });

// Upload Resume
export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    let rawText = "";
    const ext = path.extname(req.file.originalname).toLowerCase();

    if (ext === ".txt") {
      // Read plain text file
      rawText = fs.readFileSync(req.file.path, "utf8");
    } else if (ext === ".pdf") {
      
      // Extract text from PDF using textract
      rawText = await new Promise((resolve, reject) => {
        textract.fromFileWithPath(req.file.path, { preserveLineBreaks: true }, (error, text) => {
          if (error) reject(error);
          else resolve(text);
        });
      });
      console.log("Extracted PDF Text:", rawText.length);
      


      
    }
    
    else {
      return res
        .status(400)
        .json({ message: "Unsupported file type. Only .pdf and .txt allowed." });


    }
    
    // Extract skills from raw text
    let skills = [];
    try {
      skills = extractSkillsFromText(rawText);
      console.log("Skills Extracted:", skills);
    }
    catch (err) {
      console.error("Skill extraction failed:", err);
      skills = []; // fallback 🚀
      }
    

    const resume = await Resume.create({
      user: req.user ? req.user._id : null,
      fileName: req.file.originalname,
      filePath: req.file.path,
      extractedSkills: skills,
      text: rawText,
    });
    console.log("Resume Saved:", resume._id);

    // Skill Matching logic (Simple ATS score)
    const jobs = await JobRole.find();
    const matchResults = jobs.map(job => {
      const required = job.requiredSkills.map(s => s.toLowerCase());
      const extracted = skills.map(s => s.toLowerCase());
      const matched = required.filter(skill => extracted.includes(skill));
      const score = Math.round((matched.length / required.length) * 100);
      return {
        jobRole: job._id,
        score,
        matchedSkills: matched
       };
      
      });

// Old match delete (only latest resume logic)
await Match.deleteMany({ resume: resume._id });

// New match insert
await Match.insertMany(
  matchResults.map(r => ({
    resume: resume._id,
    ...r
  }))
);

return res.status(200).json({
  message: "Resume Uploaded, Processed & Matched",
  resume,
  matches: matchResults
});




  } catch (err) {
    console.error("Upload resume error:", err);
    return res.status(500).json({ message: "Error uploading resume" });
  }
};

// Get Resume
export const getResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    if (!resume)
      return res.status(404).json({ message: "Resume not found" });
    res.json(resume);
  } catch (err) {
    console.error("Get resume error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// List my resumes
export const listMyResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(resumes);
  } catch (err) {
    console.error("List resumes error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
*/