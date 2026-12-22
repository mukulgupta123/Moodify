import MoodHistory from "../models/MoodHistory.js";
import { MoodDetectionService } from "../services/moodDetectionService.js";

export async function detect(req, res) {
  const { text, emoji } = req.body;
  const result = emoji ? MoodDetectionService.fromEmoji(emoji) : MoodDetectionService.fromText(text);
  res.json(result);
}

export async function saveHistory(req, res) {
  const { mood, confidence, source, inputSummary } = req.body;
  const item = await MoodHistory.create({
    userId: req.userId, mood, confidence, source,
    inputSummary: String(inputSummary || "").slice(0, 240)
  });
  res.status(201).json({ history: item });
}
