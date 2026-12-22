export const moods = [
  { key: "happy", label: "Happy", emoji: "😊" },
  { key: "sad", label: "Sad", emoji: "😔" },
  { key: "chill", label: "Chill", emoji: "😌" },
  { key: "energetic", label: "Energetic", emoji: "⚡" },
  { key: "romantic", label: "Romantic", emoji: "❤️" },
  { key: "angry", label: "Angry", emoji: "😡" },
  { key: "stress", label: "Stress", emoji: "😮‍💨" },
  { key: "tired", label: "Tired", emoji: "😴" },
  { key: "nostalgic", label: "Nostalgic", emoji: "🕰️" },
  { key: "study", label: "Study", emoji: "📚" },
  { key: "party", label: "Party", emoji: "🎉" },
  { key: "dreamy", label: "Dreamy", emoji: "🌙" }
];

export const moodByKey = Object.fromEntries(moods.map((m) => [m.key, m]));

export function moodFromFace(expression) {
  const map = {
    happy: "happy",
    sad: "sad",
    angry: "angry",
    fearful: "stress",
    disgusted: "angry",
    surprised: "energetic",
    neutral: "chill"
  };
  return map[expression] || "chill";
}
