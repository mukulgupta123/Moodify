import { MOODS } from "../utils/moods.js";

export const moodQueries = {
  happy: ["happy Hindi Bollywood songs", "feel good Hindi songs", "upbeat Hindi songs"],
  sad: ["sad Hindi songs", "heartbreak Hindi songs", "emotional Bollywood songs"],
  chill: ["chill Hindi songs", "lofi Hindi songs", "relaxing songs"],
  energetic: ["energetic Hindi songs", "gym workout songs", "high energy Bollywood songs"],
  romantic: ["romantic Hindi songs", "love songs Bollywood", "romantic Indian songs"],
  angry: ["angry workout songs", "powerful Hindi songs", "intense rock songs"],
  stress: ["stress relief music", "calm relaxing music", "peaceful Hindi songs"],
  tired: ["relaxing sleep music", "calm Hindi songs", "soft acoustic songs"],
  nostalgic: ["nostalgic Hindi songs", "old Bollywood songs", "90s Hindi songs"],
  study: ["study music", "focus music", "lofi study music"],
  party: ["party Hindi songs", "Bollywood party songs", "dance hits India"],
  dreamy: ["dreamy music", "dream pop songs", "soft atmospheric music"]
};

const safe = (value, fallback) => String(value || fallback).replace(/[^\w\s-]/g, "").slice(0, 50);

export function buildSearchQuery({ mood, language = "Hindi", genre = "Bollywood", energy = "Medium" }) {
  const base = moodQueries[mood]?.[0] || `${mood} music`;
  const languagePart = language === "Mixed" ? "" : language;
  const genrePart = genre === "Bollywood" ? "" : genre;
  const energyPart = energy === "Medium" ? "" : `${energy} energy`;
  return [base, languagePart, genrePart, energyPart].filter(Boolean).map(safe).join(" ");
}

export async function searchYouTube({ mood, language, genre, energy }) {
  if (!process.env.YOUTUBE_API_KEY) {
    const error = new Error("YouTube API is not configured. Add YOUTUBE_API_KEY to server/.env.");
    error.code = "YOUTUBE_NOT_CONFIGURED";
    throw error;
  }
  if (!MOODS.includes(mood)) {
    const error = new Error("Invalid mood");
    error.code = "INVALID_MOOD";
    throw error;
  }

  const q = buildSearchQuery({ mood, language, genre, energy });
  const params = new URLSearchParams({
    part: "snippet",
    q,
    type: "video",
    maxResults: "12",
    safeSearch: "moderate",
    key: process.env.YOUTUBE_API_KEY
  });

  const response = await fetch(`https://www.googleapis.com/youtube/v3/search?${params}`);
  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data?.error?.message || "YouTube search failed");
    error.status = response.status;
    error.code = data?.error?.errors?.[0]?.reason || "YOUTUBE_API_ERROR";
    throw error;
  }

  return {
    query: q,
    songs: (data.items || []).map((item) => ({
      videoId: item.id.videoId,
      title: item.snippet.title,
      channelTitle: item.snippet.channelTitle,
      thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.medium?.url,
      description: item.snippet.description,
      publishedAt: item.snippet.publishedAt,
      url: `https://www.youtube.com/watch?v=${item.id.videoId}`
    }))
  };
}
