import mongoose from "mongoose";

const aiHistorySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
  feature: String,
  prompt: String,
  response: String,
  metadata: Object
}, { timestamps: true });

export default mongoose.model("AIHistory", aiHistorySchema);
