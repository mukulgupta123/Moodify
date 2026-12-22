import mongoose from "mongoose";

const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  videoId: { type: String, required: true },
  title: String,
  thumbnail: String,
  channelTitle: String,
  url: String
}, { timestamps: true });

schema.index({ userId: 1, videoId: 1 }, { unique: true });
export default mongoose.model("Favorite", schema);
