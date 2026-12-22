import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 60 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  password: { type: String, required: true, select: false },
  profileImage: { type: String, default: "" },
  preferences: {
    language: { type: String, default: "Hindi" },
    genre: { type: String, default: "Bollywood" },
    energy: { type: String, default: "Medium" }
  }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
