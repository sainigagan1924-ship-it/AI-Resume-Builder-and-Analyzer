import mongoose from "mongoose";

const jdSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
  resume: { type: mongoose.Schema.Types.ObjectId, ref: "Resume" },
  title: String,
  text: String,
  overallMatch: Number,
  keywordMatch: Number,
  missingSkills: [String],
  missingKeywords: [String],
  experienceGap: String,
  recommendations: [String]
}, { timestamps: true });

export default mongoose.model("JobDescription", jdSchema);
