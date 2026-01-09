import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  fileName: { type: String, required: true },
  filePath: { type: String, required: true },
  extractedSkills: { type: [String], default: [] },
  text: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Resume", resumeSchema);
