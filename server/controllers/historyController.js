import MoodHistory from "../models/MoodHistory.js";

export async function listHistory(req, res) {
  const history = await MoodHistory.find({ userId: req.userId }).sort({ createdAt: -1 }).limit(30);
  res.json({ history });
}
