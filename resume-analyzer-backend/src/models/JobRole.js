import mongoose from "mongoose";

const jobRoleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  description: { type: String },
  requiredSkills: { type: [String], default: [] },
  salaryRange: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("JobRole", jobRoleSchema);
