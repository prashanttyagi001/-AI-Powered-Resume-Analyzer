// models/Match.js
import mongoose from "mongoose";

const matchSchema = new mongoose.Schema({
  jobRole: { type: mongoose.Schema.Types.ObjectId, ref: "JobRole" },
  resume: { type: mongoose.Schema.Types.ObjectId, ref: "Resume" },
  matchPercentage: Number,
  matchedSkills: [String],
  missingSkills: [String],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Match", matchSchema);
