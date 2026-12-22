import { searchYouTube } from "../services/musicService.js";

export async function searchMusic(req, res) {
  try {
    const { mood, language, genre, energy } = req.query;
    const result = await searchYouTube({ mood, language, genre, energy });
    res.json(result);
  } catch (err) {
    if (err.code === "YOUTUBE_NOT_CONFIGURED") return res.status(503).json({ message: err.message });
    if (err.code === "INVALID_MOOD") return res.status(400).json({ message: err.message });
    if (err.code === "quotaExceeded") return res.status(429).json({ message: "YouTube API quota has been exceeded. Try again later." });
    res.status(err.status || 502).json({ message: err.message || "Music search failed" });
  }
}
