export const MOODS = [
  "happy", "sad", "chill", "energetic", "romantic", "angry",
  "stress", "tired", "nostalgic", "study", "party", "dreamy"
];

export const MOOD_META = {
  happy: { emoji: "😊", label: "Happy" },
  sad: { emoji: "😔", label: "Sad" },
  chill: { emoji: "😌", label: "Chill" },
  energetic: { emoji: "⚡", label: "Energetic" },
  romantic: { emoji: "❤️", label: "Romantic" },
  angry: { emoji: "😡", label: "Angry" },
  stress: { emoji: "😮‍💨", label: "Stress" },
  tired: { emoji: "😴", label: "Tired" },
  nostalgic: { emoji: "🕰️", label: "Nostalgic" },
  study: { emoji: "📚", label: "Study" },
  party: { emoji: "🎉", label: "Party" },
  dreamy: { emoji: "🌙", label: "Dreamy" }
};

export const EMOJI_MOODS = {
  "😊": "happy", "😢": "sad", "😔": "sad", "😎": "chill", "😌": "chill",
  "❤️": "romantic", "💕": "romantic", "😡": "angry", "⚡": "energetic",
  "🔥": "energetic", "😴": "tired", "📚": "study", "🎉": "party",
  "🥳": "party", "🌙": "dreamy", "🕰️": "nostalgic", "😮‍💨": "stress"
};

const KEYWORDS = {
  happy: ["happy", "great", "good", "joy", "joyful", "excited", "amazing", "awesome", "smile", "cheerful"],
  sad: ["sad", "low", "heartbroken", "cry", "crying", "upset", "lonely", "depressed", "breakup", "miss"],
  chill: ["chill", "relax", "relaxed", "calm", "peaceful", "easy", "laid back", "lofi"],
  energetic: ["energy", "energetic", "gym", "workout", "hyped", "hype", "power", "active", "pump"],
  romantic: ["love", "romantic", "romance", "crush", "date", "lover", "valentine", "heart"],
  angry: ["angry", "mad", "furious", "rage", "annoyed", "irritated", "frustrated"],
  stress: ["stress", "stressed", "anxious", "anxiety", "pressure", "overwhelmed", "tension"],
  tired: ["tired", "sleepy", "exhausted", "sleep", "drained", "fatigue"],
  nostalgic: ["nostalgic", "nostalgia", "memories", "childhood", "old days", "throwback"],
  study: ["study", "studying", "focus", "exam", "coding", "read", "work", "concentrate"],
  party: ["party", "celebrate", "celebration", "dance", "club", "birthday", "festival"],
  dreamy: ["dreamy", "dream", "night", "moon", "soft", "magical", "wonder"]
};

export function detectMoodFromText(text = "") {
  const normalized = text.toLowerCase().trim();
  if (!normalized) return { mood: "chill", confidence: 0.35, source: "text" };

  const scores = Object.fromEntries(MOODS.map((m) => [m, 0]));
  for (const mood of MOODS) {
    for (const keyword of KEYWORDS[mood]) {
      if (normalized.includes(keyword)) scores[mood] += keyword.includes(" ") ? 2 : 1;
    }
  }

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [mood, score] = sorted[0];
  if (!score) return { mood: "chill", confidence: 0.32, source: "text" };

  const second = sorted[1]?.[1] || 0;
  const confidence = Math.min(0.98, Math.max(0.55, 0.65 + (score - second) * 0.08));
  return { mood, confidence: Number(confidence.toFixed(2)), source: "text" };
}
