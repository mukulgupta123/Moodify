import mongoose from "mongoose";

const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  mood: { type: String, required: true, index: true },
  confidence: { type: Number, required: true },
  source: { type: String, required: true },
  inputSummary: { type: String, maxlength: 240, default: "" }
}, { timestamps: true });

schema.index({ userId: 1, createdAt: -1 });
export default mongoose.model("MoodHistory", schema);
