// src/models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  // extra profile fields
  avatarUrl: { type: String, default: "" },
  headline: { type: String, default: "" },
  location: { type: String, default: "" },

  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("User", userSchema);
