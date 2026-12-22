import { detectMoodFromText, EMOJI_MOODS, MOODS } from "../utils/moods.js";

export const MoodDetectionService = {
  fromText(text) {
    return detectMoodFromText(text);
  },
  fromEmoji(emoji) {
    const mood = EMOJI_MOODS[emoji] || "chill";
    return { mood, confidence: 0.98, source: "emoji" };
  },
  normalize(mood, source = "face", confidence = 0.75) {
    const safeMood = MOODS.includes(mood) ? mood : "chill";
    return { mood: safeMood, confidence: Math.min(0.99, Math.max(0, confidence)), source };
  }
};
