import mongoose from "mongoose";

const sectionSchema = new mongoose.Schema({ title: String, items: [mongoose.Schema.Types.Mixed], order: Number }, { _id: false });

const resumeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
  title: { type: String, default: "Untitled Resume" },
  template: { type: String, default: "modern" },
  personal: Object,
  summary: String,
  education: [Object],
  experience: [Object],
  projects: [Object],
  skills: [String],
  certificates: [String],
  achievements: [String],
  languages: [String],
  interests: [String],
  responsibilities: [String],
  customSections: [sectionSchema],
  versions: [{ snapshot: Object, label: String, createdAt: { type: Date, default: Date.now } }],
  share: { enabled: Boolean, slug: String }
}, { timestamps: true });

export default mongoose.model("Resume", resumeSchema);
