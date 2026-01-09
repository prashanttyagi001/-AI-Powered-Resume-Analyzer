import mongoose from "mongoose";
import dotenv from "dotenv";
import JobRole from "../src/models/JobRole.js";

dotenv.config();

const roles = [
  {
    title: "Frontend Developer",
    company: "TechCorp",
    requiredSkills: ["HTML", "CSS", "JavaScript", "React", "Git", "Responsive Design"]
  },
  {
    title: "Backend Developer (Node.js)",
    company: "ServerSoft",
    requiredSkills: ["Node.js", "Express", "MongoDB", "REST API", "JWT", "Git"]
  },
  {
    title: "Full Stack Engineer (MERN)",
    company: "WebGen",
    requiredSkills: ["React", "Node.js", "Express", "MongoDB", "JavaScript", "Git"]
  },
  {
    title: "DevOps Engineer",
    company: "CloudOps",
    requiredSkills: ["Linux", "Docker", "Kubernetes", "CI/CD", "AWS", "Git"]
  },
  {
    title: "Data Analyst",
    company: "InsightsLab",
    requiredSkills: ["Excel", "SQL", "Power BI", "Python", "Data Cleaning", "Visualization"]
  }
];

async function run() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Mongo connected ✓");

    await JobRole.deleteMany({});
    await JobRole.insertMany(roles);

    console.log("🌱 Seeded Roles Added Successfully!");
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

run();
