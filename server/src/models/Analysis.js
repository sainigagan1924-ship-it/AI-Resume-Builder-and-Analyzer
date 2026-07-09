import mongoose from "mongoose";

const analysisSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
  resume: { type: mongoose.Schema.Types.ObjectId, ref: "Resume" },
  extractedText: String,
  atsScore: Number,
  formattingScore: Number,
  grammarScore: Number,
  readability: Number,
  keywordDensity: Number,
  missingSections: [String],
  strengths: [String],
  weaknesses: [String],
  suggestions: [String]
}, { timestamps: true });

export default mongoose.model("Analysis", analysisSchema);
